export interface Transaction {
  id: number;
  workspace: string;
  plan: string;
  amount: number;
  status: string;
  date: string;
  invoice?: string;
}

// GET /transactions - Get all transactions with optional filters
export async function getTransactions(filters?: any): Promise<Transaction[]> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM transactions WHERE ...
  console.log('getTransactions called with filters:', filters);
  return [];
}

// GET /transactions/:id - Get transaction by ID
export async function getTransactionById(id: number): Promise<Transaction | null> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM transactions WHERE id = $1
  console.log('getTransactionById called with id:', id);
  return null;
}

// POST /transactions - Create new transaction (outcome)
export async function createTransaction(transaction: Partial<Transaction>): Promise<Transaction | null> {
  // TODO: Connect to Supabase backend
  // Query: INSERT INTO transactions (...) VALUES (...) RETURNING *
  console.log('createTransaction called with:', transaction);
  return null;
}

// GET /transactions/:id/invoice - Download invoice
export async function downloadInvoice(transactionId: number): Promise<Blob | null> {
  // TODO: Connect to Supabase backend
  // Endpoint: GET /transactions/:id/invoice
  console.log('downloadInvoice called with transactionId:', transactionId);
  return null;
}

// GET /finance/revenue - Get revenue overview
export async function getRevenueOverview(period?: string): Promise<any> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM revenue_stats WHERE period = $1
  console.log('getRevenueOverview called with period:', period);
  return {};
}
