-- 31. TRANSACTIONS TABLE (Financial records)
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  transaction_type VARCHAR(50) NOT NULL CHECK (transaction_type IN ('subscription', 'upgrade', 'downgrade', 'refund', 'charge')),
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  description TEXT,
  payment_method VARCHAR(50),
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  stripe_payment_intent_id VARCHAR(255),
  stripe_charge_id VARCHAR(255),
  invoice_number VARCHAR(50) UNIQUE,
  invoice_url TEXT,
  metadata JSONB DEFAULT '{}',
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for transactions
CREATE INDEX IF NOT EXISTS idx_transactions_workspace ON transactions(workspace_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(transaction_type);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(payment_status);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_transactions_invoice ON transactions(invoice_number);

-- 32. ANALYTICS EVENTS TABLE (Raw analytics data)
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  event_type VARCHAR(100) NOT NULL,
  event_category VARCHAR(50) NOT NULL, -- 'operational', 'tactical', 'strategic'
  user_id UUID REFERENCES auth.users(id),
  participant_id UUID REFERENCES participants(id),
  session_id UUID REFERENCES sessions(id),
  test_id UUID REFERENCES tests(id),
  event_data JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  occurred_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for analytics events
CREATE INDEX IF NOT EXISTS idx_analytics_events_workspace ON analytics_events(workspace_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_category ON analytics_events(event_category);
CREATE INDEX IF NOT EXISTS idx_analytics_events_user ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_participant ON analytics_events(participant_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_session ON analytics_events(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_test ON analytics_events(test_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_date ON analytics_events(occurred_at);

-- 33. DAILY ANALYTICS TABLE (Aggregated daily metrics)
CREATE TABLE IF NOT EXISTS daily_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  metric_type VARCHAR(50) NOT NULL,
  metric_category VARCHAR(50) NOT NULL, -- 'operational', 'tactical', 'strategic'
  metric_name VARCHAR(100) NOT NULL,
  metric_value NUMERIC NOT NULL DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, date, metric_type, metric_name)
);

-- Indexes for daily analytics
CREATE INDEX IF NOT EXISTS idx_daily_analytics_workspace ON daily_analytics(workspace_id);
CREATE INDEX IF NOT EXISTS idx_daily_analytics_date ON daily_analytics(date);
CREATE INDEX IF NOT EXISTS idx_daily_analytics_type ON daily_analytics(metric_type);
CREATE INDEX IF NOT EXISTS idx_daily_analytics_category ON daily_analytics(metric_category);
CREATE INDEX IF NOT EXISTS idx_daily_analytics_name ON daily_analytics(metric_name);