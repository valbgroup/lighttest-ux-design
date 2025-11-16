# LightTest API Endpoints Documentation

This document lists all required API endpoints for the LightTest platform.

## Base URL
```
Production: https://api.lighttest.app
Development: http://localhost:3000/api
```

## Authentication
All endpoints require JWT authentication except public test endpoints.
```
Authorization: Bearer {token}
```

---

## 1. Authentication & Users

### Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token
- `POST /auth/verify-email` - Verify email address

### Users
- `GET /users` - Get all users (Business Admin only)
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `PATCH /users/:id/status` - Update user status (active/suspended/disabled)
- `GET /users/profile` - Get current user profile
- `PUT /users/profile` - Update current user profile

---

## 2. Tests

### Standard Tests
- `GET /tests` - Get all tests (with query params: `?category=standard`)
- `GET /tests/:id` - Get test by ID
- `POST /tests` - Create new test
- `PUT /tests/:id` - Update test
- `DELETE /tests/:id` - Delete test
- `POST /tests/:id/archive` - Archive test
- `POST /tests/:id/publish` - Publish test
- `POST /tests/:id/duplicate` - Duplicate test
- `GET /tests/:id/statistics` - Get test statistics

### Recruitment Tests
- `GET /tests?category=recruitment` - Get recruitment tests
- (Same CRUD operations as standard tests)

---

## 3. Questions (QCM)

### Questions
- `GET /questions` - Get all questions (with filters)
- `GET /questions/:id` - Get question by ID
- `POST /questions` - Create new question
- `PUT /questions/:id` - Update question
- `DELETE /questions/:id` - Delete question
- `PATCH /questions/:id/status` - Update question status
- `POST /questions/bulk` - Bulk import questions
- `POST /questions/export` - Export questions
- `GET /questions/search` - Advanced search with filters

### Question Baskets
- `GET /baskets` - Get all question baskets
- `GET /baskets/:id` - Get basket by ID
- `POST /baskets` - Create new basket
- `PUT /baskets/:id` - Update basket
- `DELETE /baskets/:id` - Delete basket
- `GET /baskets/:id/questions` - Get questions in basket
- `POST /baskets/:id/questions` - Add questions to basket
- `DELETE /baskets/:id/questions/:questionId` - Remove question from basket

---

## 4. Sessions

### Standard Sessions
- `GET /sessions` - Get all sessions (with query params: `?type=standard`)
- `GET /sessions/:id` - Get session by ID
- `POST /sessions` - Create new session
- `PUT /sessions/:id` - Update session
- `DELETE /sessions/:id` - Delete session
- `POST /sessions/:id/start` - Start session
- `POST /sessions/:id/end` - End session
- `GET /sessions/:id/monitoring` - Real-time monitoring data
- `GET /sessions/:id/results` - Get session results
- `GET /sessions/:id/participants` - Get session participants
- `POST /sessions/:id/archive` - Archive session

### Recruitment Sessions
- `GET /sessions?type=recruitment` - Get recruitment sessions
- (Same operations as standard sessions)

### Public Sessions
- `GET /sessions/public/:code` - Get public session by code
- `POST /sessions/public/:code/start` - Start public test (guest)
- `POST /sessions/public/:code/submit` - Submit public test

---

## 5. Participants

### Participants
- `GET /participants` - Get all participants
- `GET /participants/:id` - Get participant by ID
- `POST /participants` - Create new participant
- `PUT /participants/:id` - Update participant
- `DELETE /participants/:id` - Delete participant
- `POST /participants/bulk-import` - Bulk import participants
- `POST /participants/export` - Export participants
- `GET /participants/:id/tests` - Get participant test history
- `GET /participants/:id/results` - Get participant results
- `GET /participants/:id/certificates` - Get participant certificates

### Groups
- `GET /groups` - Get all participant groups
- `GET /groups/:id` - Get group by ID
- `POST /groups` - Create new group
- `PUT /groups/:id` - Update group
- `DELETE /groups/:id` - Delete group
- `POST /groups/:id/participants` - Add participants to group
- `DELETE /groups/:id/participants/:participantId` - Remove participant from group

---

## 6. Workspaces

### Workspace Management (Business Admin)
- `GET /workspaces` - Get all workspaces
- `GET /workspaces/:id` - Get workspace by ID
- `POST /workspaces` - Create new workspace
- `PUT /workspaces/:id` - Update workspace
- `DELETE /workspaces/:id` - Delete workspace
- `PATCH /workspaces/:id/status` - Update workspace status

### Workspace Team (Client Admin)
- `GET /workspace/team` - Get workspace team members
- `POST /workspace/team` - Add team member
- `PUT /workspace/team/:userId` - Update team member
- `DELETE /workspace/team/:userId` - Remove team member

### Workspace Settings
- `GET /workspace/settings` - Get workspace settings
- `PUT /workspace/settings` - Update workspace settings
- `GET /workspace/subscription` - Get workspace subscription info
- `PUT /workspace/subscription` - Update subscription

### Workspace Logs
- `GET /workspace/logs` - Get workspace audit logs (with filters)
- `GET /workspace/logs/export` - Export audit logs

---

## 7. Master Data

### Domains
- `GET /domains` - Get all domains
- `GET /domains/:id` - Get domain by ID
- `POST /domains` - Create new domain
- `PUT /domains/:id` - Update domain
- `DELETE /domains/:id` - Delete domain

### Subdomains
- `GET /subdomains` - Get all subdomains (optional: `?domainId=xxx`)
- `GET /subdomains/:id` - Get subdomain by ID
- `POST /subdomains` - Create new subdomain
- `PUT /subdomains/:id` - Update subdomain
- `DELETE /subdomains/:id` - Delete subdomain

### Topics
- `GET /topics` - Get all topics (optional: `?subdomainId=xxx`)
- `GET /topics/:id` - Get topic by ID
- `POST /topics` - Create new topic
- `PUT /topics/:id` - Update topic
- `DELETE /topics/:id` - Delete topic

### Skills
- `GET /skills` - Get all skills (optional: `?category=xxx`)
- `GET /skills/:id` - Get skill by ID
- `POST /skills` - Create new skill
- `PUT /skills/:id` - Update skill
- `DELETE /skills/:id` - Delete skill

### Skill Types
- `GET /skill-types` - Get all skill types
- `POST /skill-types` - Create new skill type
- `PUT /skill-types/:id` - Update skill type
- `DELETE /skill-types/:id` - Delete skill type

### Branches
- `GET /branches` - Get all branches
- `POST /branches` - Create new branch
- `PUT /branches/:id` - Update branch
- `DELETE /branches/:id` - Delete branch

### Difficulty Levels
- `GET /difficulty-levels` - Get all difficulty levels

### Languages
- `GET /languages` - Get all available languages

### Tags
- `GET /tags` - Get all tags
- `POST /tags` - Create new tag
- `DELETE /tags/:id` - Delete tag

---

## 8. Analytics

### Operational Analytics
- `GET /analytics/operational` - Get operational metrics
  - Query params: `?dateRange=7d|30d|90d|1y`

### Tactical Analytics
- `GET /analytics/tactical` - Get tactical metrics
  - Query params: `?dateRange=7d|30d|90d|1y`

### Strategic Analytics
- `GET /analytics/strategic` - Get strategic metrics
  - Query params: `?dateRange=7d|30d|90d|1y`

### Dashboard Stats
- `GET /analytics/dashboard` - Get dashboard statistics
- `GET /analytics/tests/:testId` - Get test-specific analytics
- `GET /analytics/sessions/:sessionId` - Get session-specific analytics
- `GET /analytics/participants/:participantId` - Get participant performance

---

## 9. Certificates

### Certificates
- `GET /certificates` - Get all certificates (optional: `?participantId=xxx`)
- `GET /certificates/:id` - Get certificate by ID
- `POST /certificates/:id/generate` - Generate certificate
- `GET /certificates/:id/download` - Download certificate PDF
- `POST /certificates/:id/send-email` - Send certificate via email

### Certificate Templates
- `GET /certificate-templates` - Get all certificate templates
- `GET /certificate-templates/:id` - Get template by ID
- `POST /certificate-templates` - Create new template
- `PUT /certificate-templates/:id` - Update template
- `DELETE /certificate-templates/:id` - Delete template

---

## 10. Subscription Plans (Business Admin)

### Plans
- `GET /plans` - Get all plans (optional: `?category=education|professional`)
- `GET /plans/:id` - Get plan by ID
- `POST /plans` - Create new plan
- `PUT /plans/:id` - Update plan
- `DELETE /plans/:id` - Delete plan
- `PATCH /plans/:id/status` - Activate/deactivate plan

---

## 11. Finance (Business Admin)

### Transactions
- `GET /transactions` - Get all transactions (with filters)
- `GET /transactions/:id` - Get transaction by ID
- `POST /transactions` - Create new transaction (outcome)
- `GET /transactions/:id/invoice` - Download invoice
- `POST /transactions/export` - Export transactions

### Revenue Reports
- `GET /finance/revenue` - Get revenue overview
  - Query params: `?period=monthly|quarterly|yearly`

---

## 12. Support & Tickets

### Tickets
- `GET /tickets` - Get all tickets (with filters)
- `GET /tickets/:id` - Get ticket by ID
- `POST /tickets` - Create new ticket
- `PUT /tickets/:id` - Update ticket
- `DELETE /tickets/:id` - Delete ticket
- `PATCH /tickets/:id/status` - Update ticket status
- `PATCH /tickets/:id/assign` - Assign ticket to agent
- `POST /tickets/:id/messages` - Add message to ticket

---

## 13. Results & Performance

### Test Results
- `GET /results/sessions/:sessionId` - Get session results
- `GET /results/participants/:participantId` - Get participant results
- `GET /results/:resultId` - Get specific result details
- `POST /results/export` - Export results

---

## 14. Global Participants (Business Admin)

### Global Registry
- `GET /global-participants` - Get all participants across workspaces
- `GET /global-participants/:id` - Get global participant details
- `GET /global-participants/:id/workspaces` - Get participant's workspaces
- `POST /global-participants/export` - Export global participants

---

## Query Parameters

### Common Filters
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)
- `sort` - Sort field (e.g., `createdAt`, `name`)
- `order` - Sort order (`asc` or `desc`)
- `search` - Search term
- `status` - Filter by status
- `dateFrom` - Start date filter (ISO 8601)
- `dateTo` - End date filter (ISO 8601)

### Example
```
GET /tests?page=1&limit=20&sort=createdAt&order=desc&status=published&search=javascript
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
```

### Paginated Response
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

---

## Status Codes

- `200` - Success
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

---

## Notes

- All dates are in ISO 8601 format
- All endpoints support JSON request/response
- File uploads use multipart/form-data
- Rate limiting: 100 requests per minute per IP
- WebSocket endpoint for real-time monitoring: `ws://api.lighttest.app/ws`
