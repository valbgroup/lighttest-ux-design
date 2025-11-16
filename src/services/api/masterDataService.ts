import { supabase } from "@/integrations/supabase/client";

export interface Domain {
  id: number;
  name: string;
  subdomains?: Subdomain[];
}

export interface Subdomain {
  id: number;
  name: string;
  domainId: number;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
}

export async function getDomains(): Promise<Domain[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /domains
  return [];
}

export async function getSubdomains(domainId?: number): Promise<Subdomain[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /subdomains?domainId={domainId}
  return [];
}

export async function getSkills(): Promise<Skill[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /skills
  return [];
}

export async function createDomain(domain: Partial<Domain>): Promise<Domain | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /domains
  return null;
}

export async function createSubdomain(subdomain: Partial<Subdomain>): Promise<Subdomain | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /subdomains
  return null;
}

export async function createSkill(skill: Partial<Skill>): Promise<Skill | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /skills
  return null;
}
