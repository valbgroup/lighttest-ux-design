import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: ('client' | 'participant' | 'admin')[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
    const { user, profile, loading } = useAuth();
    const location = useLocation();

    // Show loading spinner while auth is initializing
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    // No user - redirect to login
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // User exists but no profile - show error with retry option
    if (!profile) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
                <h1 className="text-2xl font-bold text-destructive mb-2">Profile Not Found</h1>
                <p className="text-muted-foreground mb-4">
                    We couldn't load your profile data. This may be a temporary issue.
                </p>
                <div className="flex gap-4">
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                    >
                        Retry
                    </button>
                    <button
                        onClick={async () => {
                            // Clear any cached session and redirect to login
                            localStorage.clear();
                            window.location.href = '/login';
                        }}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90"
                    >
                        Sign Out
                    </button>
                </div>
            </div>
        );
    }

    // Check role permissions
    if (allowedRoles && (!profile.role || !allowedRoles.includes(profile.role))) {
        // Redirect to appropriate dashboard based on role
        if (profile.role === 'client') {
            return <Navigate to="/client/dashboard" replace />;
        } else if (profile.role === 'participant') {
            return <Navigate to="/participant/dashboard" replace />;
        } else if (profile.role === 'admin') {
            return <Navigate to="/business/dashboard" replace />;
        }
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};
