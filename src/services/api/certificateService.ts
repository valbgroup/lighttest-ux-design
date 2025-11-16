export interface Certificate {
  id: number;
  title: string;
  testName: string;
  dateIssued: string;
  score: number;
  thumbnail?: string;
}

// GET /certificates - Get all certificates with optional participant filter
export async function getCertificates(participantId?: number): Promise<Certificate[]> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM certificates WHERE participant_id = $1 (if participantId provided)
  console.log('getCertificates called with participantId:', participantId);
  return [];
}

// GET /certificates/:id - Get certificate by ID
export async function getCertificateById(id: number): Promise<Certificate | null> {
  // TODO: Connect to Supabase backend
  // Query: SELECT * FROM certificates WHERE id = $1
  console.log('getCertificateById called with id:', id);
  return null;
}

// GET /certificates/:id/download - Download certificate PDF
export async function downloadCertificate(id: number): Promise<Blob | null> {
  // TODO: Connect to Supabase backend
  // Endpoint: GET /certificates/:id/download
  console.log('downloadCertificate called with id:', id);
  return null;
}

// POST /certificates/:id/generate - Generate certificate
export async function generateCertificate(participantId: number, testId: number): Promise<Certificate | null> {
  // TODO: Connect to Supabase backend
  // Query: INSERT INTO certificates (...) VALUES (...) RETURNING *
  console.log('generateCertificate called with participantId:', participantId, 'testId:', testId);
  return null;
}

// POST /certificates/:id/send-email - Send certificate via email
export async function sendCertificateEmail(id: number, email: string): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Endpoint: POST /certificates/:id/send-email
  console.log('sendCertificateEmail called with id:', id, 'email:', email);
  return false;
}
