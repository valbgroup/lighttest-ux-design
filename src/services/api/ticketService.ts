import { supabase } from "@/integrations/supabase/client";

export interface Ticket {
  id: number;
  title: string;
  status: string;
  priority: string;
  created: string;
  category?: string;
  user?: string;
  workspace?: string;
  message?: string;
  participantName?: string;
}

export async function getTickets(): Promise<Ticket[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /tickets
  return [];
}

export async function getTicketById(id: number): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /tickets/:id
  return null;
}

export async function createTicket(ticket: Partial<Ticket>): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /tickets
  return null;
}

export async function updateTicket(id: number, ticket: Partial<Ticket>): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /tickets/:id
  return null;
}

export async function deleteTicket(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /tickets/:id
  return false;
}
