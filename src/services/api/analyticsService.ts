import { supabase } from "@/integrations/supabase/client";

export interface AnalyticsData {
  testsToday?: number;
  activeParticipants?: number;
  completionRate?: number;
  avgScore?: number;
}

export async function getOperationalAnalytics(dateRange: string): Promise<AnalyticsData> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /analytics/operational?range={dateRange}
  return {};
}

export async function getTacticalAnalytics(dateRange: string): Promise<AnalyticsData> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /analytics/tactical?range={dateRange}
  return {};
}

export async function getStrategicAnalytics(dateRange: string): Promise<AnalyticsData> {
  // TODO: Connect to Supabase backend
  // Expected endpoint: GET /analytics/strategic?range={dateRange}
  return {};
}
