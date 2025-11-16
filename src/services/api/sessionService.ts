import { supabase } from "@/integrations/supabase/client";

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

export async function getSessions(type?: "standard" | "recruitment"): Promise<Session[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /sessions?type={type}
  return [];
}

export async function getSessionById(id: number): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /sessions/:id
  return null;
}

export async function createSession(session: Partial<Session>): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /sessions
  return null;
}

export async function updateSession(id: number, session: Partial<Session>): Promise<Session | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /sessions/:id
  return null;
}

export async function deleteSession(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /sessions/:id
  return false;
}

export async function getArchivedSessions(): Promise<Session[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /sessions/archived
  return [];
}
