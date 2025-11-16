import { supabase } from "@/integrations/supabase/client";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  profile?: string;
  status?: string;
  created?: string;
}

export async function getUsers(): Promise<User[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /users
  return [];
}

export async function getUserById(id: number): Promise<User | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /users/:id
  return null;
}

export async function createUser(user: Partial<User>): Promise<User | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /users
  return null;
}

export async function updateUser(id: number, user: Partial<User>): Promise<User | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /users/:id
  return null;
}

export async function deleteUser(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /users/:id
  return false;
}
