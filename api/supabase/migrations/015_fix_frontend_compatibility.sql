-- MIGRATION: Fix database schema to match frontend expectations
-- This migration aligns backend data models with frontend interfaces

-- 1. TESTS TABLE - Add frontend-compatible fields using regular columns
ALTER TABLE tests 
ADD COLUMN IF NOT EXISTS title VARCHAR(255),
ADD COLUMN IF NOT EXISTS last_updated TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS archived BOOLEAN DEFAULT FALSE;

-- Update existing records
UPDATE tests SET title = name WHERE title IS NULL;
UPDATE tests SET last_updated = updated_at WHERE last_updated IS NULL;
UPDATE tests SET archived = (status = 'archived') WHERE archived IS NULL;

-- 2. QUESTIONS TABLE - Add frontend-compatible fields
ALTER TABLE questions 
ADD COLUMN IF NOT EXISTS question_text TEXT,
ADD COLUMN IF NOT EXISTS correct_answer TEXT;

-- Update existing records
UPDATE questions SET question_text = text WHERE question_text IS NULL;

-- 3. SESSIONS TABLE - Add frontend-compatible fields
ALTER TABLE sessions 
ADD COLUMN IF NOT EXISTS linked_test VARCHAR(255),
ADD COLUMN IF NOT EXISTS session_date TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS participants_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS average_score NUMERIC(5,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS pass_rate NUMERIC(5,2) DEFAULT 0;

-- Update existing records
UPDATE sessions SET session_date = COALESCE(start_date, created_at) WHERE session_date IS NULL;

-- 4. PARTICIPANTS TABLE - Add frontend-compatible fields
ALTER TABLE participants 
ADD COLUMN IF NOT EXISTS participant_name VARCHAR(201),
ADD COLUMN IF NOT EXISTS participant_status VARCHAR(50);

-- Update existing records
UPDATE participants SET participant_name = COALESCE(first_name || ' ' || last_name, first_name, last_name, email) WHERE participant_name IS NULL;
UPDATE participants SET participant_status = status WHERE participant_status IS NULL;

-- 5. PARTICIPANT RESULTS TABLE - Add frontend-compatible fields
ALTER TABLE participant_results 
ADD COLUMN IF NOT EXISTS participant_name VARCHAR(201),
ADD COLUMN IF NOT EXISTS participant_email VARCHAR(255),
ADD COLUMN IF NOT EXISTS test_passed BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS completion_duration TEXT,
ADD COLUMN IF NOT EXISTS completed_at_timestamp TIMESTAMPTZ;

-- Update existing records
UPDATE participant_results SET 
  participant_name = (
    SELECT COALESCE(p.first_name || ' ' || p.last_name, p.first_name, p.last_name, p.email)
    FROM participants p 
    WHERE p.id = participant_results.participant_id
  ),
  participant_email = (
    SELECT email FROM participants WHERE id = participant_results.participant_id
  ),
  test_passed = (
    score >= (
      SELECT passing_score FROM tests WHERE id = participant_results.test_id
    )
  ),
  completion_duration = CASE 
    WHEN completed_at IS NOT NULL AND started_at IS NOT NULL
    THEN 
      CASE 
        WHEN EXTRACT(EPOCH FROM (completed_at - started_at)) < 60 
        THEN ROUND(EXTRACT(EPOCH FROM (completed_at - started_at)))::TEXT || 's'
        ELSE ROUND(EXTRACT(EPOCH FROM (completed_at - started_at)) / 60)::TEXT || 'min'
      END
    ELSE NULL
  END,
  completed_at_timestamp = completed_at
WHERE participant_name IS NULL;

-- 6. USERS TABLE - Create frontend-compatible view
-- Note: auth.users is managed by Supabase, so we create a view instead
CREATE OR REPLACE VIEW frontend_users AS
SELECT 
  u.id::TEXT as id,  -- Convert UUID to TEXT for frontend compatibility
  u.email,
  COALESCE(u.raw_user_meta_data->>'name', u.email) as name,
  COALESCE(u.raw_user_meta_data->>'role', 'user') as role,
  COALESCE(u.raw_user_meta_data->>'profile', 'default') as profile,
  CASE 
    WHEN u.email_confirmed_at IS NOT NULL THEN 'active'
    ELSE 'pending'
  END as status,
  u.created_at as created
FROM auth.users u;

-- 7. WORKSPACES TABLE - Add frontend-compatible fields
ALTER TABLE workspaces 
ADD COLUMN IF NOT EXISTS workspace_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS workspace_admin UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS user_count INTEGER DEFAULT 0;

-- Update existing records
UPDATE workspaces SET workspace_name = name WHERE workspace_name IS NULL;
UPDATE workspaces SET 
  workspace_admin = (
    SELECT user_id 
    FROM user_roles 
    WHERE workspace_id = workspaces.id AND role = 'admin' 
    LIMIT 1
  ),
  user_count = (
    SELECT COUNT(*)::INTEGER 
    FROM workspace_users 
    WHERE workspace_id = workspaces.id
  )
WHERE workspace_admin IS NULL;

-- 8. CREATE FUNCTION TO CONVERT UUID TO INTEGER FOR FRONTEND COMPATIBILITY
-- This creates a mapping between UUID primary keys and sequential integers
CREATE TABLE IF NOT EXISTS frontend_id_mapping (
  table_name VARCHAR(100) NOT NULL,
  uuid_id UUID NOT NULL,
  frontend_id INTEGER GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (table_name, uuid_id),
  UNIQUE(table_name, frontend_id)
);

-- Function to get or create frontend ID for any UUID
CREATE OR REPLACE FUNCTION get_frontend_id(table_name TEXT, uuid_id UUID)
RETURNS INTEGER AS $$
DECLARE
  result INTEGER;
BEGIN
  -- Try to get existing mapping
  SELECT frontend_id INTO result
  FROM frontend_id_mapping
  WHERE frontend_id_mapping.table_name = $1 AND frontend_id_mapping.uuid_id = $2;
  
  -- If not found, create new mapping
  IF result IS NULL THEN
    INSERT INTO frontend_id_mapping (table_name, uuid_id)
    VALUES ($1, $2)
    RETURNING frontend_id INTO result;
  END IF;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Create views that expose frontend-compatible IDs
CREATE OR REPLACE VIEW frontend_tests AS
SELECT 
  get_frontend_id('tests', t.id) as id,
  t.title,
  t.name,
  t.description,
  t.category,
  t.status,
  t.duration,
  t.passing_score,
  t.below_passing_message,
  t.above_passing_message,
  t.generate_certificate,
  t.certificate_template_id,
  t.antifraud_settings,
  t.created_by::TEXT as createdBy,
  t.created_at,
  t.updated_at as lastUpdated,
  t.archived,
  -- Calculate question count dynamically
  (
    SELECT COUNT(*)::INTEGER 
    FROM test_questions 
    WHERE test_questions.test_id = t.id
  ) as questions,
  t.workspace_id
FROM tests t;

CREATE OR REPLACE VIEW frontend_questions AS
SELECT 
  get_frontend_id('questions', q.id) as id,
  q.text,
  q.question_text as text_display,
  q.explanation,
  q.domain_id,
  q.subdomain_id,
  q.topic_id,
  q.difficulty_id,
  q.language_code,
  q.status,
  q.created_by::TEXT as createdBy,
  q.created_at,
  q.updated_at,
  q.correct_answer as correctAnswer,
  -- Get choices as JSON array
  (
    SELECT json_agg(
      json_build_object(
        'id', qc.id::TEXT,
        'text', qc.choice_text,
        'isCorrect', qc.is_correct,
        'order', qc.choice_order
      ) ORDER BY qc.choice_order
    )
    FROM question_choices qc
    WHERE qc.question_id = q.id
  ) as choices,
  q.workspace_id
FROM questions q;

CREATE OR REPLACE VIEW frontend_sessions AS
SELECT 
  get_frontend_id('sessions', s.id) as id,
  s.name,
  s.linked_test,
  s.session_date as date,
  s.type,
  s.status,
  s.access_code,
  s.start_date,
  s.end_date,
  s.is_permanent,
  s.timezone,
  s.mode,
  s.max_participants,
  s.guest_fields,
  s.settings,
  s.antifraud_settings,
  s.notification_settings,
  s.created_by::TEXT as createdBy,
  s.created_at,
  s.updated_at,
  s.participants_count as participants,
  s.average_score as avgScore,
  s.pass_rate as passRate,
  s.workspace_id
FROM sessions s;

CREATE OR REPLACE VIEW frontend_participants AS
SELECT 
  get_frontend_id('participants', p.id) as id,
  p.participant_name as name,
  p.first_name,
  p.last_name,
  p.email,
  p.phone,
  p.date_of_birth,
  p.group_id,
  p.participant_status as status,
  p.metadata,
  p.created_at,
  p.updated_at,
  p.workspace_id
FROM participants p;

CREATE OR REPLACE VIEW frontend_participant_results AS
SELECT 
  get_frontend_id('participant_results', pr.id) as id,
  pr.participant_name as participantName,
  pr.participant_email as email,
  pr.score,
  pr.test_passed as passed,
  pr.completion_duration as duration,
  pr.completed_at_timestamp as completedAt,
  pr.correct_answers,
  pr.total_questions,
  pr.time_spent,
  pr.started_at,
  pr.status,
  pr.answers,
  pr.metadata,
  pr.certificate_generated,
  pr.certificate_id,
  pr.created_at,
  pr.updated_at,
  pr.workspace_id,
  pr.participant_id,
  pr.session_id,
  pr.test_id
FROM participant_results pr;

-- 9. UPDATE RLS POLICIES TO WORK WITH FRONTEND-COMPATIBLE VIEWS
-- These policies will be updated in the RLS policies migration file