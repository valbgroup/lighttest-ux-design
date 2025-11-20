-- 15. PARTICIPANTS TABLE (Test takers)
CREATE TABLE IF NOT EXISTS participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  date_of_birth DATE,
  group_id UUID,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, email)
);

-- Indexes for participants
CREATE INDEX IF NOT EXISTS idx_participants_workspace ON participants(workspace_id);
CREATE INDEX IF NOT EXISTS idx_participants_user ON participants(user_id);
CREATE INDEX IF NOT EXISTS idx_participants_email ON participants(email);
CREATE INDEX IF NOT EXISTS idx_participants_group ON participants(group_id);
CREATE INDEX IF NOT EXISTS idx_participants_status ON participants(status);

-- 16. PARTICIPANT GROUPS TABLE (Participant organization)
CREATE TABLE IF NOT EXISTS participant_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for participant groups
CREATE INDEX IF NOT EXISTS idx_participant_groups_workspace ON participant_groups(workspace_id);
CREATE INDEX IF NOT EXISTS idx_participant_groups_created_by ON participant_groups(created_by);

-- 17. PARTICIPANT TEST RESULTS TABLE (Test results and scores)
CREATE TABLE IF NOT EXISTS participant_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  participant_id UUID REFERENCES participants(id) ON DELETE CASCADE NOT NULL,
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE NOT NULL,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  correct_answers INTEGER NOT NULL DEFAULT 0,
  total_questions INTEGER NOT NULL DEFAULT 0,
  time_spent INTEGER, -- in seconds
  started_at TIMESTAMPTZ NOT NULL,
  completed_at TIMESTAMPTZ,
  status VARCHAR(50) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned', 'time_expired')),
  answers JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  certificate_generated BOOLEAN DEFAULT FALSE,
  certificate_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for participant results
CREATE INDEX IF NOT EXISTS idx_participant_results_workspace ON participant_results(workspace_id);
CREATE INDEX IF NOT EXISTS idx_participant_results_participant ON participant_results(participant_id);
CREATE INDEX IF NOT EXISTS idx_participant_results_session ON participant_results(session_id);
CREATE INDEX IF NOT EXISTS idx_participant_results_test ON participant_results(test_id);
CREATE INDEX IF NOT EXISTS idx_participant_results_status ON participant_results(status);
CREATE INDEX IF NOT EXISTS idx_participant_results_score ON participant_results(score);
CREATE INDEX IF NOT EXISTS idx_participant_results_completed ON participant_results(completed_at);