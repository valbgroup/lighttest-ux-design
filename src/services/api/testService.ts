import { supabase } from "@/integrations/supabase/client";

export interface Test {
  id: number;
  title: string;
  status: string;
  createdBy: string;
  lastUpdated: string;
  questions: number;
  archived: boolean;
  category?: "standard" | "recruitment";
  antifraud?: boolean;
}

export async function getTests(category?: "standard" | "recruitment"): Promise<Test[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /tests?category={category}
  return [];
}

export async function getTestById(id: number): Promise<Test | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /tests/:id
  return null;
}

export async function createTest(test: Partial<Test>): Promise<Test | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /tests
  return null;
}

export async function updateTest(id: number, test: Partial<Test>): Promise<Test | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /tests/:id
  return null;
}

export async function deleteTest(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /tests/:id
  return false;
}

export async function archiveTest(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /tests/:id/archive
  return false;
}
