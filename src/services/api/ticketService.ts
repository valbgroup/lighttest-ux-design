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

// GET /tickets - Get all tickets with optional filters
export async function getTickets(filters?: any): Promise<Ticket[]> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM tickets WHERE ...
  console.log('getTickets called with filters:', filters);
  return [];
}

// GET /tickets/:id - Get ticket by ID
export async function getTicketById(id: number): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM tickets WHERE id = $1
  console.log('getTicketById called with id:', id);
  return null;
}

// POST /tickets - Create new ticket
export async function createTicket(ticket: Partial<Ticket>): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Query: INSERT INTO tickets (...) VALUES (...) RETURNING *
  console.log('createTicket called with:', ticket);
  return null;
}

// PUT /tickets/:id - Update ticket
export async function updateTicket(id: number, ticket: Partial<Ticket>): Promise<Ticket | null> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE tickets SET ... WHERE id = $1 RETURNING *
  console.log('updateTicket called with id:', id, 'data:', ticket);
  return null;
}

// DELETE /tickets/:id - Delete ticket
export async function deleteTicket(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: DELETE FROM tickets WHERE id = $1
  console.log('deleteTicket called with id:', id);
  return false;
}

// PATCH /tickets/:id/status - Update ticket status
export async function updateTicketStatus(id: number, status: string): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE tickets SET status = $2 WHERE id = $1
  console.log('updateTicketStatus called with id:', id, 'status:', status);
  return false;
}

// PATCH /tickets/:id/assign - Assign ticket to agent
export async function assignTicket(id: number, agentId: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Query: UPDATE tickets SET assigned_to = $2 WHERE id = $1
  console.log('assignTicket called with id:', id, 'agentId:', agentId);
  return false;
}
