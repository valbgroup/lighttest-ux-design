import { supabase } from "@/integrations/supabase/client";

export interface Transaction {
  id: number;
  workspace: string;
  plan: string;
  amount: number;
  status: string;
  date: string;
  invoice?: string;
}

export async function getTransactions(): Promise<Transaction[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /transactions
  return [];
}

export async function getTransactionById(id: number): Promise<Transaction | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /transactions/:id
  return null;
}

export async function downloadInvoice(transactionId: number): Promise<Blob | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /transactions/:id/invoice
  return null;
}
