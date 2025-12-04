import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase, withTimeout, supabaseFetch } from "@/integrations/supabase/client";

interface Profile {
    id: string;
    full_name: string | null;
    role: 'client' | 'participant' | 'admin' | null;
    created_at: string;
    updated_at: string;
}

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    session: Session | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<{ error: any }>;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Timeout for auth operations (5 seconds)
const AUTH_TIMEOUT_MS = 5000;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch profile using direct REST API (bypasses supabase-js issues)
    const fetchProfile = async (userId: string, accessToken: string): Promise<Profile | null> => {
        console.log('AuthContext: Fetching profile for user:', userId);

        try {
            const { data, error } = await withTimeout(
                supabaseFetch<Profile[]>('profiles', {
                    select: '*',
                    filter: { column: 'id', value: userId },
                    accessToken,
                }),
                AUTH_TIMEOUT_MS,
                'Profile fetch timed out'
            );

            if (error) {
                console.error('AuthContext: Profile fetch error:', error);
                return null;
            }

            if (data && data.length > 0) {
                console.log('AuthContext: Profile found:', data[0]);
                return data[0];
            }

            console.warn('AuthContext: No profile found for user');
            return null;
        } catch (error) {
            console.error('AuthContext: Profile fetch failed:', error);
            return null;
        }
    };

    const refreshProfile = async () => {
        if (session?.user && session?.access_token) {
            const profileData = await fetchProfile(session.user.id, session.access_token);
            setProfile(profileData);
        }
    };

    useEffect(() => {
        let mounted = true;

        const initialize = async () => {
            console.log('AuthContext: Starting initialization...');

            try {
                // Get session with timeout
                const { data, error } = await withTimeout(
                    supabase.auth.getSession(),
                    AUTH_TIMEOUT_MS,
                    'Session fetch timed out'
                );

                if (error) {
                    console.error('AuthContext: Session error:', error);
                    if (mounted) setLoading(false);
                    return;
                }

                const currentSession = data?.session;

                if (mounted) {
                    setSession(currentSession);
                    setUser(currentSession?.user ?? null);

                    if (currentSession?.user && currentSession?.access_token) {
                        console.log('AuthContext: Session found, fetching profile...');
                        const profileData = await fetchProfile(
                            currentSession.user.id,
                            currentSession.access_token
                        );
                        if (mounted) setProfile(profileData);
                    } else {
                        console.log('AuthContext: No session found');
                    }
                }
            } catch (error) {
                console.error('AuthContext: Initialization failed:', error);
            } finally {
                if (mounted) {
                    console.log('AuthContext: Initialization complete');
                    setLoading(false);
                }
            }
        };

        initialize();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, newSession) => {
                console.log('AuthContext: Auth event:', event);

                if (!mounted) return;

                // Handle sign in
                if (event === 'SIGNED_IN' && newSession?.user) {
                    setLoading(true);
                    setSession(newSession);
                    setUser(newSession.user);

                    if (newSession.access_token) {
                        const profileData = await fetchProfile(
                            newSession.user.id,
                            newSession.access_token
                        );
                        if (mounted) setProfile(profileData);
                    }

                    if (mounted) setLoading(false);
                }

                // Handle sign out
                if (event === 'SIGNED_OUT') {
                    setSession(null);
                    setUser(null);
                    setProfile(null);
                    setLoading(false);
                }

                // Handle token refresh
                if (event === 'TOKEN_REFRESHED' && newSession) {
                    setSession(newSession);
                }
            }
        );

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const signIn = async (email: string, password: string) => {
        try {
            const { error } = await withTimeout(
                supabase.auth.signInWithPassword({ email, password }),
                AUTH_TIMEOUT_MS,
                'Sign in timed out'
            );
            return { error };
        } catch (error: any) {
            return { error };
        }
    };

    const signOut = async () => {
        try {
            await withTimeout(
                supabase.auth.signOut(),
                AUTH_TIMEOUT_MS,
                'Sign out timed out'
            );
        } catch (error) {
            console.error('AuthContext: Sign out error:', error);
        } finally {
            // Always clear state
            setSession(null);
            setUser(null);
            setProfile(null);

            // Clear all Supabase-related storage to ensure clean logout
            const keysToRemove: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));

            // Also clear sessionStorage
            for (let i = 0; i < sessionStorage.length; i++) {
                const key = sessionStorage.key(i);
                if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => sessionStorage.removeItem(key));

            // Redirect to login
            window.location.href = '/login';
        }
    };

    return (
        <AuthContext.Provider
            value={{ user, profile, session, loading, signIn, signOut, refreshProfile }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
