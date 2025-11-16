import { supabase } from "@/integrations/supabase/client";

export interface Participant {
  id: number;
  name: string;
  email: string;
  group?: string;
  status?: string;
}

export interface ParticipantResult {
  id: number;
  participantName: string;
  email: string;
  score: number;
  passed: boolean;
  duration: string;
  completedAt: string;
}

export async function getParticipants(): Promise<Participant[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /participants
  return [];
}

export async function getParticipantById(id: number): Promise<Participant | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /participants/:id
  return null;
}

export async function createParticipant(participant: Partial<Participant>): Promise<Participant | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /participants
  return null;
}

export async function updateParticipant(id: number, participant: Partial<Participant>): Promise<Participant | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /participants/:id
  return null;
}

export async function deleteParticipant(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /participants/:id
  return false;
}

export async function getParticipantResults(sessionId: number): Promise<ParticipantResult[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /sessions/:id/results
  return [];
}
