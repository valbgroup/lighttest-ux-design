-- LightTest Database Schema
-- Multi-tenant SaaS platform for online testing

-- 1. SUBSCRIPTION PLANS TABLE (Create first to avoid FK issues)
CREATE TABLE IF NOT EXISTS subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) CHECK (category IN ('education', 'professional')),
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  billing_cycle VARCHAR(20) CHECK (billing_cycle IN ('monthly', 'yearly')),
  features JSONB DEFAULT '{}',
  max_workspaces INTEGER DEFAULT 1,
  max_users INTEGER DEFAULT 10,
  max_participants INTEGER DEFAULT 100,
  max_tests INTEGER DEFAULT 50,
  max_sessions INTEGER DEFAULT 100,
  storage_gb INTEGER DEFAULT 10,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for subscription plans
CREATE INDEX IF NOT EXISTS idx_plans_category ON subscription_plans(category);
CREATE INDEX IF NOT EXISTS idx_plans_active ON subscription_plans(is_active);

-- Insert default plans
INSERT INTO subscription_plans (name, description, category, price, billing_cycle, features, max_workspaces, max_users, max_participants, max_tests, max_sessions, storage_gb) VALUES
('Trial', '14-day free trial with full features', 'education', 0, 'monthly', '{"trial": true, "trial_days": 14}', 1, 5, 50, 10, 20, 5),
('Basic Education', 'Perfect for small schools and training centers', 'education', 99, 'monthly', '{"support": "email", "certificates": true}', 1, 10, 200, 50, 100, 10),
('Professional', 'Complete solution for enterprises', 'professional', 299, 'monthly', '{"support": "priority", "certificates": true, "api_access": true}', 1, 50, 1000, 200, 500, 50),
('Enterprise', 'Custom solution for large organizations', 'professional', 999, 'monthly', '{"support": "dedicated", "certificates": true, "api_access": true, "custom_branding": true}', 5, 200, 5000, 1000, 2000, 200)
ON CONFLICT DO NOTHING;

-- 2. WORKSPACES TABLE (Multi-tenancy foundation)
CREATE TABLE IF NOT EXISTS workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  profile VARCHAR(50) NOT NULL CHECK (profile IN ('Education', 'Professional')),
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'inactive')),
  super_admin_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES subscription_plans(id),
  subscription_start DATE,
  subscription_expiry DATE,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for workspaces
CREATE INDEX IF NOT EXISTS idx_workspaces_status ON workspaces(status);
CREATE INDEX IF NOT EXISTS idx_workspaces_super_admin ON workspaces(super_admin_id);
CREATE INDEX IF NOT EXISTS idx_workspaces_plan ON workspaces(plan_id);