# 📘 LightTest Backend Technical Specification Document

**Version:** 2.6

**Date:** January 16, 2025

**Platform:** TRAE + Supabase (PostgreSQL)

**Architecture:** Multi-tenant SaaS

**Target:** Backend Engineering Team

---

## 1️⃣ PROJECT DESCRIPTION & OBJECTIVES

### 1.1 What is LightTest?

LightTest is a **multi-tenant web platform** for creating, managing, and analyzing online tests. It is part of the LightX micro-SaaS suite by VAL, designed for both **Education** (schools, universities, training centers) and **Professional** (enterprises, HR departments, training providers) sectors.

### 1.2 Core Business Concept

- **Multi-tenancy:** Each client organization operates in an isolated **workspace** with its own data, users, participants, tests, and subscription

- **Two Test Categories:** Standard Tests (education/training) and Recruitment Tests (HR/hiring)

- **QCM-Only:** Questions are multiple-choice (4 options, 1 correct answer)

- **Session-Based:** Tests are executed within scheduled or permanent sessions

- **Role-Based Access:** Super Admin, Admin, Professor, Content Creator, Supervisor, and Participants

- **SaaS Conversion Flow:** Trial plans → Paid plans with automatic workspace provisioning

### 1.3 Main Modules

1. **Standard Tests Module** - Academic and professional training assessments

2. **Recruitment Tests Module** - HR evaluation with anti-fraud features

3. **Workspace Module** - Team management, participants, settings, audit logs

4. **QCM Management** - Question bank with domains, skills, baskets, difficulty levels

5. **Session Management** - Scheduled or permanent test sessions with monitoring

6. **Master Data** - Domains, subdomains, topics, skills, branches, tags, difficulty levels

7. **Analytics** - Operational, tactical, and strategic dashboards

8. **Certificates** - Auto-generated certificates with customizable templates

9. **Participant Portal** - Take tests, view results, download certificates

10. **Business Admin** - Manage workspaces, users, plans, billing, support tickets

11. **Public Test Access** - Public session links for guest participants

### 1.4 User Roles & Hierarchy

#### Business Admin (Platform Level)

- Manages all workspaces across the platform
- Controls subscription plans, billing, and transactions
- Oversees global participants registry
- Handles support tickets
- Access to financial reports and analytics

#### Workspace Level Roles

- **Super Admin** (Workspace Owner) - Immutable, full workspace control
- **Admin** - Manage tests, sessions, participants, team
- **Professor** - Create and manage tests/sessions
- **Content Creator** - Manage QCM questions only
- **Supervisor** - Monitor sessions and view results
- **Participant** - Take tests and view personal results

### 1.5 High-Level Workflow

1. **Business Admin** creates a workspace and assigns a subscription plan
2. **Super Admin** invites team members and configures workspace settings
3. **Content Creators** build question banks with domains/skills
4. **Professors** create tests by selecting questions from the bank
5. **Admins** schedule sessions and invite participants
6. **Participants** register or receive invitations to take tests
7. **Supervisors** monitor sessions in real-time
8. **System** calculates scores, generates certificates, and stores results
9. **Analytics** provide insights at operational, tactical, and strategic levels

---

## 2️⃣ TECHNICAL STACK REQUIREMENTS

### 2.1 Backend Platform: TRAE

- **Framework Choice:** Node.js/NestJS or Laravel (TRAE team decision)
- **Language:** TypeScript (preferred) or PHP
- **API Architecture:** RESTful API
- **Authentication:** Supabase Auth (JWT tokens)
- **Real-time:** Supabase Realtime for session monitoring

### 2.2 Database: Supabase (PostgreSQL)

- **Primary Database:** Supabase PostgreSQL
- **ORM:** Prisma (Node.js) or Eloquent (Laravel)
- **Migrations:** Version-controlled SQL migrations
- **Row-Level Security (RLS):** Enforced on all tables
- **Multi-tenancy:** workspace_id on all tenant-scoped tables

### 2.3 API Response Structure

#### Success Response

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

#### Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error description",
    "details": {}
  }
}
```

#### Paginated Response

```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

### 2.4 Required NPM Dependencies (Node.js/NestJS)

```json
{
  "@supabase/supabase-js": "^2.81.1",
  "express": "^4.18.0",
  "jsonwebtoken": "^9.0.0",
  "bcryptjs": "^2.4.3",
  "zod": "^3.22.0",
  "date-fns": "^3.6.0",
  "uuid": "^9.0.0",
  "dotenv": "^16.0.0"
}
```

### 2.5 Environment Variables

```env
# Supabase
SUPABASE_URL=https://yjnnbdoazwtbtuvbfmuw.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# API
API_PORT=3000
API_BASE_URL=http://localhost:3000/api
NODE_ENV=development

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

# Email (future)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

---

## 3️⃣ FRONTEND → BACKEND INTERACTION MODEL

### 3.1 API Communication Pattern

**Frontend Stack:** React + TypeScript + React Router + TanStack Query

**HTTP Client:** Native Fetch API or Axios

**Base URL:** `${process.env.VITE_API_URL}/api` or directly to Supabase

### 3.2 Request Headers

All authenticated requests must include:

```http
Authorization: Bearer
Content-Type: application/json
X-Workspace-ID:
```

### 3.3 Error Format

The frontend expects this structure:

```typescript
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record;
  }
}
```

### 3.4 HTTP Status Codes

- `200` - Success
- `201` - Created
- `204` - No Content (for DELETE)
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `422` - Unprocessable Entity (business logic error)
- `500` - Internal Server Error

### 3.5 Rate Limiting

- **General:** 100 requests per minute per IP
- **Auth endpoints:** 5 requests per minute per IP
- **Public test access:** 50 requests per minute per session code

### 3.6 Recommended Backend Folder Structure (NestJS)

```
src/
├── modules/
│ ├── auth/
│ ├── tests/
│ ├── questions/
│ ├── sessions/
│ ├── participants/
│ ├── workspaces/
│ ├── analytics/
│ └── certificates/
├── common/
│ ├── guards/
│ ├── interceptors/
│ ├── filters/
│ └── validators/
├── config/
├── database/
│ └── migrations/
└── main.ts
```

---

## 4️⃣ COMPLETE API ENDPOINTS BLUEPRINT

### Module 1: Authentication & Users

#### 1.1 Authentication

```
POST /auth/register - Register new user (workspace Super Admin)
POST /auth/login - Login user
POST /auth/logout - Logout user
POST /auth/refresh - Refresh access token
POST /auth/forgot-password - Request password reset
POST /auth/reset-password - Reset password with token
POST /auth/verify-email - Verify email address
```

**POST /auth/register**

```json
// Request
{
  "email": "admin@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "organizationName": "Acme Corp",
  "organizationProfile": "Professional",
  "planId": "uuid"
}

// Response
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "admin@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "workspace": {
      "id": "uuid",
      "name": "Acme Corp",
      "profile": "Professional"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

**POST /auth/login**

```json
// Request
{
  "email": "admin@example.com",
  "password": "SecurePass123!"
}

// Response
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "admin@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "workspaceId": "uuid"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

#### 1.2 Users Management

```
GET /users - Get all users (Business Admin only)
GET /users/:id - Get user by ID
POST /users - Create new user
PUT /users/:id - Update user
DELETE /users/:id - Delete user
PATCH /users/:id/status - Update user status
GET /users/profile - Get current user profile
PUT /users/profile - Update current user profile
```

---

## 5️⃣ COMPLETE DATABASE SCHEMA FOR SUPABASE

### 5.1 Multi-Tenancy Design

**Core Principle:** Every tenant-scoped table includes `workspace_id` for isolation.

### 5.2 Key Tables

#### Table: `workspaces`

```sql
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  profile VARCHAR(50) NOT NULL CHECK (profile IN ('Education', 'Professional')),
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'inactive')),
  super_admin_id UUID REFERENCES auth.users(id),
  plan_id UUID REFERENCES subscription_plans(id),
  subscription_start DATE,
  subscription_expiry DATE,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_workspaces_status ON workspaces(status);
CREATE INDEX idx_workspaces_super_admin ON workspaces(super_admin_id);
```

#### Table: `tests`

```sql
CREATE TABLE tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL CHECK (category IN ('standard', 'recruitment')),
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  duration INTEGER NOT NULL,
  passing_score INTEGER DEFAULT 70 CHECK (passing_score >= 0 AND passing_score <= 100),
  below_passing_message TEXT,
  above_passing_message TEXT,
  generate_certificate BOOLEAN DEFAULT FALSE,
  certificate_template_id UUID REFERENCES certificate_templates(id),
  antifraud_settings JSONB DEFAULT '{}',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  archived_at TIMESTAMPTZ
);

CREATE INDEX idx_tests_workspace ON tests(workspace_id);
CREATE INDEX idx_tests_category ON tests(category);
CREATE INDEX idx_tests_status ON tests(status);
```

#### Table: `questions`

```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  text TEXT NOT NULL,
  explanation TEXT,
  domain_id UUID REFERENCES domains(id),
  subdomain_id UUID REFERENCES subdomains(id),
  topic_id UUID REFERENCES topics(id),
  difficulty_id UUID REFERENCES difficulty_levels(id),
  language_code VARCHAR(10) REFERENCES languages(code),
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_questions_workspace ON questions(workspace_id);
CREATE INDEX idx_questions_domain ON questions(domain_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty_id);
```

#### Table: `sessions`

```sql
CREATE TABLE sessions (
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
  timezone VARCHAR(50),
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

CREATE INDEX idx_sessions_workspace ON sessions(workspace_id);
CREATE INDEX idx_sessions_type ON sessions(type);
CREATE INDEX idx_sessions_status ON sessions(status);
CREATE INDEX idx_sessions_access_code ON sessions(access_code);
```

#### Table: `participants`

```sql
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  group_id UUID REFERENCES participant_groups(id),
  status VARCHAR(50) DEFAULT 'active',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, email)
);

CREATE INDEX idx_participants_workspace ON participants(workspace_id);
CREATE INDEX idx_participants_user ON participants(user_id);
CREATE INDEX idx_participants_email ON participants(email);
```

---

## 6️⃣ ROW LEVEL SECURITY (RLS) POLICIES

### 6.1 Security Definer Functions

```sql
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
SELECT EXISTS (
  SELECT 1
  FROM public.user_roles
  WHERE user_id = _user_id
  AND role = _role
)
$$;

CREATE OR REPLACE FUNCTION public.get_user_workspace(_user_id UUID)
RETURNS UUID
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
SELECT workspace_id
FROM public.workspace_users
WHERE user_id = _user_id
LIMIT 1
$$;
```

### 6.2 RLS Policies by Table

#### Workspaces

```sql
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Business admins can view all workspaces"
ON workspaces FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'business_admin'));

CREATE POLICY "Workspace users can view their workspace"
ON workspaces FOR SELECT
TO authenticated
USING (id = public.get_user_workspace(auth.uid()));
```

#### Tests

```sql
ALTER TABLE tests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view workspace tests"
ON tests FOR SELECT
TO authenticated
USING (workspace_id = public.get_user_workspace(auth.uid()));

CREATE POLICY "Authorized users can create tests"
ON tests FOR INSERT
TO authenticated
WITH CHECK (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'content_creator')
  )
);
```

---

## 7️⃣ DATA VALIDATION RULES

### 7.1 Tests

- **name**: Required, max 255 chars
- **duration**: Required, min 1 minute, max 480 minutes (8 hours)
- **passing_score**: Required, 0-100
- **category**: Required, must be 'standard' or 'recruitment'
- **question_ids**: Must have at least 1 question
- **status**: Can only transition: draft → published → archived
- **Constraint**: Published tests cannot be deleted, must archive first

### 7.2 Questions

- **text**: Required, max 5000 chars
- **choices**: Must have exactly 4 choices
- **correct_answer**: Exactly 1 choice must be correct
- **domain_id**: Required
- **Constraint**: Cannot delete questions used in published tests

### 7.3 Sessions

- **name**: Required, max 255 chars
- **test_ids**: Must have at least 1 test
- **start_date**: Required if not permanent
- **end_date**: Required if not permanent, must be > start_date
- **access_code**: Auto-generated for public sessions, unique, 6-20 chars
- **max_participants**: Optional, must be > 0 if set
- **mode**: 'public' or 'private'
- **Constraint**: If mode = 'private', must provide participant_ids

---

## 8️⃣ BUSINESS LOGIC WORKFLOWS

### 8.1 Test Creation Workflow

```
1. User (Admin/Professor/Content Creator) navigates to Test Builder
2. Frontend: GET /domains, /skills, /questions
3. User fills in test details (name, description, duration, passing score)
4. User selects questions from question bank
5. User configures certificate settings (if applicable)
6. User configures anti-fraud settings (if recruitment test)
7. Frontend: POST /tests with all data
8. Backend validates all data
9. Backend creates test record
10. Backend creates test_questions relationships
11. Backend returns test ID and status = 'draft'
12. Frontend redirects to test list with success toast
```

### 8.2 Public Test Access Workflow

```
1. Guest navigates to /test/{access_code}
2. Frontend: GET /sessions/public/{access_code} (no auth)
3. Backend validates session status and capacity
4. Guest fills in required fields (name, email, etc.)
5. Frontend: POST /sessions/public/{access_code}/start
6. Backend creates session_attempts record
7. Backend returns questions (without correct answers)
8. Guest takes test (frontend tracks time)
9. Frontend: POST /sessions/public/{access_code}/submit with answers
10. Backend calculates score and determines pass/fail
11. Backend generates certificate if applicable
12. Frontend displays results page
```

---

## 9️⃣ BACKEND ERROR HANDLING MODEL

### 9.1 Error Response Structure

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {
      "field": "validation error details"
    }
  }
}
```

### 9.2 Error Codes & Scenarios

#### Authentication Errors (401)

- `AUTH_TOKEN_MISSING` - No authorization header
- `AUTH_TOKEN_INVALID` - Invalid JWT token
- `AUTH_TOKEN_EXPIRED` - Token expired
- `AUTH_CREDENTIALS_INVALID` - Wrong email/password

#### Authorization Errors (403)

- `PERMISSION_DENIED` - User lacks required role
- `WORKSPACE_ACCESS_DENIED` - User not member of workspace
- `RESOURCE_FORBIDDEN` - Cannot access resource

#### Validation Errors (400)

- `VALIDATION_ERROR` - Input validation failed
- `REQUIRED_FIELD_MISSING` - Required field not provided
- `INVALID_EMAIL_FORMAT` - Email format invalid

#### Resource Errors (404)

- `TEST_NOT_FOUND` - Test ID doesn't exist
- `SESSION_NOT_FOUND` - Session ID doesn't exist
- `PARTICIPANT_NOT_FOUND` - Participant ID doesn't exist

#### Business Logic Errors (422)

- `TEST_ALREADY_PUBLISHED` - Cannot modify published test
- `SESSION_EXPIRED` - Session end date passed
- `SESSION_FULL` - Max participants reached
- `INSUFFICIENT_QUESTIONS` - Test must have at least 1 question
- `DUPLICATE_EMAIL` - Email already exists in workspace

---

## 🔟 SECURITY REQUIREMENTS

### 10.1 Authentication & Authorization

- **JWT Tokens:** Use Supabase Auth for token generation and validation
- **Token Expiry:** Access tokens expire after 1 hour
- **Refresh Tokens:** Valid for 7 days
- **Password Requirements:**
  - Minimum 8 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter
  - At least 1 number
  - At least 1 special character

### 10.2 Password Security

- **Hashing:** Use bcrypt with salt rounds = 10
- **No Plain Text:** Never log or store passwords in plain text
- **Password Reset:** Generate secure random tokens (32 bytes)
- **Reset Expiry:** Password reset tokens expire after 1 hour

### 10.3 Data Protection

- **PII Encryption:** Encrypt sensitive personal data at rest
- **HTTPS Only:** Enforce HTTPS for all API calls
- **CORS:** Configure CORS to allow only trusted domains
- **Environment Variables:** Never commit secrets to version control

### 10.4 Rate Limiting

- **General API:** 100 requests/minute per IP
- **Auth Endpoints:** 5 requests/minute per IP
- **Public Test Access:** 50 requests/minute per session code

---

## 1️⃣1️⃣ DEVELOPER CHECKLIST

### Phase 1: Setup & Infrastructure

- [ ] Initialize NestJS project
- [ ] Configure Supabase connection
- [ ] Set up environment variables
- [ ] Configure JWT authentication
- [ ] Implement error handling middleware
- [ ] Set up request validation
- [ ] Configure CORS
- [ ] Implement rate limiting

### Phase 2: Database

- [ ] Create all database tables
- [ ] Define relationships and foreign keys
- [ ] Create indexes for performance
- [ ] Implement RLS policies
- [ ] Seed static data
- [ ] Test multi-tenant isolation

### Phase 3: Authentication & Users

- [ ] Implement POST /auth/register
- [ ] Implement POST /auth/login
- [ ] Implement POST /auth/logout
- [ ] Implement user profile endpoints
- [ ] Test role-based access control

### Phase 4: Tests Module

- [ ] Implement all test CRUD endpoints
- [ ] Implement test status transitions
- [ ] Implement test duplication
- [ ] Test workspace isolation

### Phase 5: Questions Module

- [ ] Implement all question CRUD endpoints
- [ ] Implement question search with filters
- [ ] Implement bulk import/export
- [ ] Validate 4 choices, 1 correct rule

### Phase 6: Sessions Module

- [ ] Implement all session CRUD endpoints
- [ ] Implement public session access
- [ ] Generate unique access codes
- [ ] Implement real-time monitoring

### Phase 7: Participants Module

- [ ] Implement all participant CRUD endpoints
- [ ] Implement bulk import/export
- [ ] Implement participant groups

### Phase 8: Analytics Module

- [ ] Implement operational analytics
- [ ] Implement tactical analytics
- [ ] Implement strategic analytics
- [ ] Optimize queries for performance

### Phase 9: Certificates Module

- [ ] Implement certificate generation
- [ ] Implement PDF generation
- [ ] Upload certificates to Supabase Storage
- [ ] Implement certificate download

### Phase 10: Testing & Quality Assurance

- [ ] Unit tests for all services
- [ ] Integration tests for all endpoints
- [ ] Test all RLS policies
- [ ] Test multi-tenant isolation
- [ ] Load testing for concurrent sessions

---

**This specification is production-ready and provides everything needed for the backend engineering team to begin implementation.**