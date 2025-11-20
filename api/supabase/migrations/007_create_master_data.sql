-- 18. DOMAINS TABLE (Master data)
CREATE TABLE IF NOT EXISTS domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  code VARCHAR(50) UNIQUE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default domains
INSERT INTO domains (name, description, code) VALUES
('Mathematics', 'Mathematical concepts and problem solving', 'MATH'),
('Science', 'Natural sciences including physics, chemistry, biology', 'SCI'),
('Computer Science', 'Programming, algorithms, and computer systems', 'CS'),
('Language', 'Language skills and communication', 'LANG'),
('Business', 'Business management and entrepreneurship', 'BUS'),
('Engineering', 'Engineering principles and applications', 'ENG')
ON CONFLICT (code) DO NOTHING;

-- 19. SUBDOMAINS TABLE
CREATE TABLE IF NOT EXISTS subdomains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain_id UUID REFERENCES domains(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  code VARCHAR(50),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(domain_id, code)
);

-- Insert default subdomains
INSERT INTO subdomains (domain_id, name, description, code) VALUES
((SELECT id FROM domains WHERE code = 'MATH'), 'Algebra', 'Algebraic expressions and equations', 'ALG'),
((SELECT id FROM domains WHERE code = 'MATH'), 'Geometry', 'Geometric shapes and properties', 'GEO'),
((SELECT id FROM domains WHERE code = 'CS'), 'Programming', 'Software development and coding', 'PROG'),
((SELECT id FROM domains WHERE code = 'CS'), 'Data Structures', 'Arrays, lists, trees, graphs', 'DS'),
((SELECT id FROM domains WHERE code = 'LANG'), 'Grammar', 'Language structure and rules', 'GRAM'),
((SELECT id FROM domains WHERE code = 'BUS'), 'Marketing', 'Marketing strategies and concepts', 'MKT')
ON CONFLICT DO NOTHING;

-- 20. TOPICS TABLE
CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subdomain_id UUID REFERENCES subdomains(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  code VARCHAR(50),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(subdomain_id, code)
);

-- 21. SKILLS TABLE
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  domain_id UUID REFERENCES domains(id),
  subdomain_id UUID REFERENCES subdomains(id),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  level VARCHAR(50) CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for skills
CREATE INDEX IF NOT EXISTS idx_skills_workspace ON skills(workspace_id);
CREATE INDEX IF NOT EXISTS idx_skills_domain ON skills(domain_id);
CREATE INDEX IF NOT EXISTS idx_skills_subdomain ON skills(subdomain_id);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_level ON skills(level);
CREATE INDEX IF NOT EXISTS idx_skills_created_by ON skills(created_by);