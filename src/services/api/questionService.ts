import { supabase } from "@/integrations/supabase/client";

export interface Question {
  id: number;
  text: string;
  choices: { id: string; text: string }[];
  correctAnswer?: string;
  domain?: string;
  subdomain?: string;
  skill?: string;
  difficulty?: string;
}

export async function getQuestions(filters?: {
  domain?: string;
  subdomain?: string;
  skill?: string;
  difficulty?: string;
}): Promise<Question[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /questions with query params
  return [];
}

export async function getQuestionById(id: number): Promise<Question | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /questions/:id
  return null;
}

export async function createQuestion(question: Partial<Question>): Promise<Question | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /questions
  return null;
}

export async function updateQuestion(id: number, question: Partial<Question>): Promise<Question | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /questions/:id
  return null;
}

export async function deleteQuestion(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /questions/:id
  return false;
}

export async function bulkImportQuestions(questions: Partial<Question>[]): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /questions/bulk
  return false;
}
