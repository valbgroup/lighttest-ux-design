import { supabase } from "@/integrations/supabase/client";

export interface Certificate {
  id: number;
  title: string;
  testName: string;
  dateIssued: string;
  score: number;
  thumbnail?: string;
}

export async function getCertificates(participantId?: number): Promise<Certificate[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /certificates?participantId={participantId}
  return [];
}

export async function getCertificateById(id: number): Promise<Certificate | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /certificates/:id
  return null;
}

export async function downloadCertificate(id: number): Promise<Blob | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /certificates/:id/download
  return null;
}
