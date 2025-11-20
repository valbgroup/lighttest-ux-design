-- 12. SESSIONS TABLE (Test sessions)
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL CHECK (type IN ('standard', 'recruitment')),
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'active', 'completed', 'archived')),
  access_code VARCHAR(20) UNIQUE,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  is_permanent BOOLEAN DEFAULT FALSE,
  timezone VARCHAR(50) DEFAULT 'UTC',
  mode VARCHAR(50) DEFAULT 'public' CHECK (mode IN ('public', 'private')),
  max_participants INTEGER,
  guest_fields JSONB DEFAULT '{}',
  settings JSONB DEFAULT '{}',
  antifraud_settings JSONB DEFAULT '{}',
  notification_settings JSONB DEFAULT '{}',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for sessions
CREATE INDEX IF NOT EXISTS idx_sessions_workspace ON sessions(workspace_id);
CREATE INDEX IF NOT EXISTS idx_sessions_type ON sessions(type);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_sessions_access_code ON sessions(access_code);
CREATE INDEX IF NOT EXISTS idx_sessions_dates ON sessions(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_sessions_created_by ON sessions(created_by);

-- 13. SESSION TESTS TABLE (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS session_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE NOT NULL,
  test_order INTEGER NOT NULL DEFAULT 0,
  is_mandatory BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(session_id, test_id)
);

-- Indexes for session tests
CREATE INDEX IF NOT EXISTS idx_session_tests_session ON session_tests(session_id);
CREATE INDEX IF NOT EXISTS idx_session_tests_test ON session_tests(test_id);

-- 14. SESSION PARTICIPANTS TABLE (Session-participant relationship) - Will create after participants table