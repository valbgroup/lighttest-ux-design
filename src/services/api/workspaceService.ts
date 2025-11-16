import { supabase } from "@/integrations/supabase/client";

export interface Workspace {
  id: number;
  name: string;
  profile: string;
  admin: string;
  plan: string;
  status: string;
  created: string;
  users: number;
}

export async function getWorkspaces(): Promise<Workspace[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /workspaces
  return [];
}

export async function getWorkspaceById(id: number): Promise<Workspace | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /workspaces/:id
  return null;
}

export async function createWorkspace(workspace: Partial<Workspace>): Promise<Workspace | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /workspaces
  return null;
}

export async function updateWorkspace(id: number, workspace: Partial<Workspace>): Promise<Workspace | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /workspaces/:id
  return null;
}

export async function deleteWorkspace(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /workspaces/:id
  return false;
}
