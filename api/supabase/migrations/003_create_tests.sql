-- 6. TESTS TABLE (Core test management)
CREATE TABLE IF NOT EXISTS tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL CHECK (category IN ('standard', 'recruitment')),
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  duration INTEGER NOT NULL CHECK (duration > 0 AND duration <= 480), -- 1 minute to 8 hours
  passing_score INTEGER DEFAULT 70 CHECK (passing_score >= 0 AND passing_score <= 100),
  below_passing_message TEXT,
  above_passing_message TEXT,
  generate_certificate BOOLEAN DEFAULT FALSE,
  certificate_template_id UUID, -- Will add FK constraint later
  antifraud_settings JSONB DEFAULT '{}',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  archived_at TIMESTAMPTZ
);

-- Indexes for tests
CREATE INDEX IF NOT EXISTS idx_tests_workspace ON tests(workspace_id);
CREATE INDEX IF NOT EXISTS idx_tests_category ON tests(category);
CREATE INDEX IF NOT EXISTS idx_tests_status ON tests(status);
CREATE INDEX IF NOT EXISTS idx_tests_created_by ON tests(created_by);