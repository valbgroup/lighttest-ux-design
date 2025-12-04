import { supabase } from "@/integrations/supabase/client";

/**
 * This file is now deprecated - profile fetching is handled directly
 * in AuthContext using supabaseFetch for reliability.
 * 
 * Keeping this file for backwards compatibility with any imports.
 */

export const waitForProfile = async (userId: string, maxRetries = 5, interval = 1000) => {
    console.warn('waitForProfile is deprecated - use AuthContext.fetchProfile instead');

    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.access_token) {
        throw new Error('No session available');
    }

    const url = import.meta.env.VITE_SUPABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await fetch(
                `${url}/rest/v1/profiles?id=eq.${userId}&select=*`,
                {
                    headers: {
                        'apikey': anonKey,
                        'Authorization': `Bearer ${session.access_token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (response.ok) {
                const data = await response.json();
                if (data && data.length > 0) {
                    return data[0];
                }
            }
        } catch (error) {
            console.warn('waitForProfile attempt failed:', error);
        }

        if (i < maxRetries - 1) {
            await new Promise(resolve => setTimeout(resolve, interval));
        }
    }

    throw new Error('Profile not found after retries');
};
