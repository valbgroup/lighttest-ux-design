// Supabase client with workarounds for hanging issues
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Create client with minimal config to avoid locking issues
export const supabase: SupabaseClient<Database> = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'implicit',
      // Use memory storage to avoid localStorage locking issues
      // Session will be lost on page refresh, but we handle that with getSession
    },
  }
);

// Helper to wrap any promise with a timeout
export const withTimeout = <T>(
  promise: Promise<T>,
  timeoutMs: number,
  errorMessage: string = 'Operation timed out'
): Promise<T> => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(errorMessage));
    }, timeoutMs);

    promise
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
};

// Direct fetch helper for Supabase REST API (bypasses supabase-js issues)
export const supabaseFetch = async <T>(
  table: string,
  options: {
    select?: string;
    filter?: { column: string; value: string };
    accessToken?: string;
  } = {}
): Promise<{ data: T | null; error: Error | null }> => {
  try {
    const { select = '*', filter, accessToken } = options;

    let url = `${SUPABASE_URL}/rest/v1/${table}?select=${encodeURIComponent(select)}`;
    if (filter) {
      url += `&${filter.column}=eq.${filter.value}`;
    }

    const headers: Record<string, string> = {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
    };

    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }

    const response = await fetch(url, { headers });

    if (!response.ok) {
      const errorText = await response.text();
      return { data: null, error: new Error(`HTTP ${response.status}: ${errorText}`) };
    }

    const data = await response.json();
    return { data: data as T, error: null };
  } catch (error: any) {
    return { data: null, error };
  }
};

console.log('Supabase client initialized');