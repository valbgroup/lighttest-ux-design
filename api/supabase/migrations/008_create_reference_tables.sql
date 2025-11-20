-- 22. DIFFICULTY LEVELS TABLE
CREATE TABLE IF NOT EXISTS difficulty_levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  level_order INTEGER NOT NULL UNIQUE,
  color VARCHAR(7), -- Hex color code
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default difficulty levels
INSERT INTO difficulty_levels (name, description, level_order, color) VALUES
('Easy', 'Basic level questions suitable for beginners', 1, '#10b981'),
('Medium', 'Intermediate level questions requiring some knowledge', 2, '#f59e0b'),
('Hard', 'Advanced level questions for experienced users', 3, '#ef4444'),
('Expert', 'Expert level questions for specialists', 4, '#8b5cf6')
ON CONFLICT (level_order) DO NOTHING;

-- 23. LANGUAGES TABLE
CREATE TABLE IF NOT EXISTS languages (
  code VARCHAR(10) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  native_name VARCHAR(100),
  direction VARCHAR(10) DEFAULT 'ltr' CHECK (direction IN ('ltr', 'rtl')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default languages
INSERT INTO languages (code, name, native_name, direction) VALUES
('en', 'English', 'English', 'ltr'),
('fr', 'French', 'Français', 'ltr'),
('es', 'Spanish', 'Español', 'ltr'),
('de', 'German', 'Deutsch', 'ltr'),
('ar', 'Arabic', 'العربية', 'rtl'),
('zh', 'Chinese', '中文', 'ltr')
ON CONFLICT (code) DO NOTHING;

-- 24. BRANCHES TABLE (Physical locations)
CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  postal_code VARCHAR(20),
  phone VARCHAR(50),
  email VARCHAR(255),
  manager_id UUID REFERENCES auth.users(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for branches
CREATE INDEX IF NOT EXISTS idx_branches_workspace ON branches(workspace_id);
CREATE INDEX IF NOT EXISTS idx_branches_city ON branches(city);
CREATE INDEX IF NOT EXISTS idx_branches_manager ON branches(manager_id);

-- 25. TAGS TABLE
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(100) NOT NULL,
  color VARCHAR(7), -- Hex color code
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, name)
);

-- Indexes for tags
CREATE INDEX IF NOT EXISTS idx_tags_workspace ON tags(workspace_id);
CREATE INDEX IF NOT EXISTS idx_tags_name ON tags(name);
CREATE INDEX IF NOT EXISTS idx_tags_created_by ON tags(created_by);

-- 26. QUESTION TAGS TABLE (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS question_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE NOT NULL,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(question_id, tag_id)
);

-- Indexes for question tags
CREATE INDEX IF NOT EXISTS idx_question_tags_question ON question_tags(question_id);
CREATE INDEX IF NOT EXISTS idx_question_tags_tag ON question_tags(tag_id);