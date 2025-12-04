import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

export type UserProfile = "Education" | "Professional";

interface UserProfileContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  isLoading: boolean;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

export const UserProfileProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile>("Professional");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrgType = async () => {
      if (!user) {
        console.log("UserProfileContext: No user, skipping org fetch");
        setIsLoading(false);
        return;
      }

      try {
        console.log("UserProfileContext: Fetching org type for user", user.id);
        const { data, error } = await supabase
          .from('profiles')
          .select(`
            organization:organizations (
              plan_profile
            )
          `)
          .eq('id', user.id)
          .single();

        console.log("UserProfileContext: Query result:", { data, error });

        if (error) {
          console.error("UserProfileContext: Error fetching organization:", error);
          // Don't throw, just use default
          setIsLoading(false);
          return;
        }

        // Handle potential array or object response from Supabase join
        const orgData = (data as any)?.organization;
        console.log("UserProfileContext: Organization data:", orgData);

        const orgType = Array.isArray(orgData)
          ? orgData[0]?.plan_profile
          : orgData?.plan_profile;

        if (orgType) {
          console.log("UserProfileContext: Setting profile to:", orgType);
          setProfile(orgType as UserProfile);
        } else {
          console.warn("UserProfileContext: No organization found, using default 'Professional'");
          // Keep default "Professional" - user might not have organization yet
        }
      } catch (error) {
        console.error("UserProfileContext: Exception fetching organization type:", error);
        // Use default profile, don't block the app
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrgType();
  }, [user]);

  return (
    <UserProfileContext.Provider value={{ profile, setProfile, isLoading }}>
      {children}
    </UserProfileContext.Provider>
  );
};

export const useUserProfile = () => {
  const context = useContext(UserProfileContext);
  if (context === undefined) {
    throw new Error("useUserProfile must be used within a UserProfileProvider");
  }
  return context;
};
