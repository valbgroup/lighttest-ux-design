import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { signIn, user, profile, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  // Redirect when profile is loaded
  useEffect(() => {
    if (user && profile) {
      console.log("Login: Redirecting user with role:", profile.role);
      if (profile.role === 'client') {
        navigate('/client/dashboard');
      } else if (profile.role === 'participant') {
        navigate('/participant/dashboard');
      } else if (profile.role === 'admin') {
        navigate('/business/dashboard');
      } else {
        navigate('/');
      }
    } else if (user && !loading && !profile) {
      // User is logged in but profile failed to load
      console.error("Login: User authenticated but profile not found. Auth loading:", loading);
      setIsLoading(false); // Reset button state
      toast({
        title: "Profile Error",
        description: "Your account exists but we couldn't load your profile. Please contact support.",
        variant: "destructive"
      });
    }
  }, [user, profile, loading, navigate, toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signIn(formData.email, formData.password);

      if (error) throw error;

      toast({
        title: "Welcome back!",
        description: "Logging you in...",
      });

      // Navigation will happen via useEffect once profile is loaded

    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Invalid email or password",
        variant: "destructive"
      });
      setIsLoading(false);
    }
  };

  // Expose supabase for debugging
  useEffect(() => {
    (window as any).supabase = supabase;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* ... rest of the component ... */}

      <section className="py-20 flex-1">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-3xl">Welcome Back</CardTitle>
                <CardDescription>
                  Log in to your LightTest workspace
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="john@acme.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                        Forgot password?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Log In"}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-primary hover:underline">
                      Sign up
                    </Link>
                  </p>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        Or
                      </span>
                    </div>
                  </div>

                  <p className="text-center text-sm text-muted-foreground">
                    Looking to take a test?{" "}
                    <Link to="/register-participant" className="text-primary hover:underline">
                      Register as Participant
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
