-- 8. QUESTIONS TABLE (QCM Question bank)
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  text TEXT NOT NULL,
  explanation TEXT,
  domain_id UUID,
  subdomain_id UUID,
  topic_id UUID,
  difficulty_id UUID,
  language_code VARCHAR(10) DEFAULT 'en',
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for questions
CREATE INDEX IF NOT EXISTS idx_questions_workspace ON questions(workspace_id);
CREATE INDEX IF NOT EXISTS idx_questions_domain ON questions(domain_id);
CREATE INDEX IF NOT EXISTS idx_questions_subdomain ON questions(subdomain_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty_id);
CREATE INDEX IF NOT EXISTS idx_questions_status ON questions(status);
CREATE INDEX IF NOT EXISTS idx_questions_created_by ON questions(created_by);

-- 9. QUESTION CHOICES TABLE (Multiple choice options)
CREATE TABLE IF NOT EXISTS question_choices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE NOT NULL,
  choice_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT FALSE,
  choice_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(question_id, choice_order)
);

-- Indexes for question choices
CREATE INDEX IF NOT EXISTS idx_question_choices_question ON question_choices(question_id);
CREATE INDEX IF NOT EXISTS idx_question_choices_correct ON question_choices(question_id, is_correct);

-- 10. QUESTION BASKETS TABLE (Question organization)
CREATE TABLE IF NOT EXISTS question_baskets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for question baskets
CREATE INDEX IF NOT EXISTS idx_question_baskets_workspace ON question_baskets(workspace_id);
CREATE INDEX IF NOT EXISTS idx_question_baskets_created_by ON question_baskets(created_by);

-- 11. BASKET QUESTIONS TABLE (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS basket_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  basket_id UUID REFERENCES question_baskets(id) ON DELETE CASCADE NOT NULL,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE NOT NULL,
  added_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(basket_id, question_id)
);

-- Indexes for basket questions
CREATE INDEX IF NOT EXISTS idx_basket_questions_basket ON basket_questions(basket_id);
CREATE INDEX IF NOT EXISTS idx_basket_questions_question ON basket_questions(question_id);