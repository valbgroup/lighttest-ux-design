export interface Session {
  id: number;
  name: string;
  linkedTest: string;
  date: string;
  participants: number;
  status: string;
  avgScore?: number;
  passRate?: number;
}

// GET /sessions - Get all sessions with optional type filter
export async function getSessions(type?: "standard" | "recruitment"): Promise<Session[]> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM sessions WHERE type = $1 (if type provided)
  console.log('getSessions called with type:', type);
  return [];
}

// GET /sessions/:id - Get session by ID
export async function getSessionById(id: number): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM sessions WHERE id = $1
  console.log('getSessionById called with id:', id);
  return null;
}

// POST /sessions - Create new session
export async function createSession(session: Partial<Session>): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Query: INSERT INTO sessions (...) VALUES (...) RETURNING *
  console.log('createSession called with:', session);
  return null;
}

// PUT /sessions/:id - Update session
export async function updateSession(id: number, session: Partial<Session>): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE sessions SET ... WHERE id = $1 RETURNING *
  console.log('updateSession called with id:', id, 'data:', session);
  return null;
}

// DELETE /sessions/:id - Delete session
export async function deleteSession(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: DELETE FROM sessions WHERE id = $1
  console.log('deleteSession called with id:', id);
  return false;
}

// POST /sessions/:id/archive - Archive session
export async function archiveSession(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE sessions SET archived = true WHERE id = $1
  console.log('archiveSession called with id:', id);
  return false;
}

// GET /sessions/archived - Get archived sessions
export async function getArchivedSessions(): Promise<Session[]> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM sessions WHERE archived = true
  console.log('getArchivedSessions called');
  return [];
}

// POST /sessions/:id/start - Start session
export async function startSession(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE sessions SET status = 'active', started_at = NOW() WHERE id = $1
  console.log('startSession called with id:', id);
  return false;
}

// POST /sessions/:id/end - End session
export async function endSession(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE sessions SET status = 'completed', ended_at = NOW() WHERE id = $1
  console.log('endSession called with id:', id);
  return false;
}

// GET /sessions/:id/monitoring - Get real-time monitoring data
export async function getSessionMonitoring(id: number): Promise<any | null> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM session_monitoring WHERE session_id = $1
  console.log('getSessionMonitoring called with id:', id);
  return null;
}
