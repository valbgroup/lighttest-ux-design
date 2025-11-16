import { supabase } from "@/integrations/supabase/client";

export interface Plan {
  id: number;
  name: string;
  category: "education" | "professional";
  priceUSD: number;
  yearlyDiscountPercent: number;
  features: string[];
  isTrial: boolean;
  trialDuration?: number;
  trialMaxQCM?: number;
  trialMaxTests?: number;
  trialMaxParticipants?: number;
  trialAnalyticsEnabled?: boolean;
  trialRecruitmentEnabled?: boolean;
  trialRestrictions?: string;
}

export async function getPlans(category?: "education" | "professional"): Promise<Plan[]> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /plans?category={category}
  return [];
}

export async function getPlanById(id: number): Promise<Plan | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /plans/:id
  return null;
}

export async function createPlan(plan: Partial<Plan>): Promise<Plan | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: POST /plans
  return null;
}

export async function updatePlan(id: number, plan: Partial<Plan>): Promise<Plan | null> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: PUT /plans/:id
  return null;
}

export async function deletePlan(id: number): Promise<boolean> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: DELETE /plans/:id
  return false;
}
