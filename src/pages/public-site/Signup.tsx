import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";
import { PlanSummaryCard } from "@/components/PlanSummaryCard";
import { supabase } from "@/integrations/supabase/client";
import { waitForProfile } from "@/utils/auth-helpers";

// This should match the plans from BusinessPlans and LandingPage
const allPlans = [
  {
    id: "trial-edu",
    name: "Education Trial",
    description: "Try LightTest for free - perfect for educators",
    priceUSD: 0,
    category: "Education" as const,
    isTrial: true,
    trialDuration: 14,
    trialMaxQCM: 30,
    trialMaxTests: 1,
    trialMaxParticipants: 10,
    trialAnalyticsEnabled: false,
    trialRecruitmentEnabled: false,
    yearlyDiscountPercent: 0,
    features: ["14-day free trial", "Up to 10 participants", "1 active test", "30 QCM questions", "Email support"],
  },
  {
    id: "trial-pro",
    name: "Professional Trial",
    description: "Try our professional features risk-free",
    priceUSD: 0,
    category: "Professional" as const,
    isTrial: true,
    trialDuration: 14,
    trialMaxQCM: 50,
    trialMaxTests: 2,
    trialMaxParticipants: 25,
    trialAnalyticsEnabled: true,
    trialRecruitmentEnabled: true,
    yearlyDiscountPercent: 0,
    features: ["14-day free trial", "Up to 25 participants", "2 active tests", "50 QCM questions", "Basic analytics", "Recruitment tests"],
  },
  {
    id: "1",
    name: "Starter Edu",
    description: "Perfect for schools and small academic teams",
    priceUSD: 29,
    category: "Education" as const,
    yearlyDiscountPercent: 20,
    features: ["Up to 100 participants", "10 active tests", "Basic analytics", "Email support"],
  },
  {
    id: "2",
    name: "Professional Edu",
    description: "Best for growing educational institutions",
    priceUSD: 69,
    category: "Education" as const,
    yearlyDiscountPercent: 25,
    features: ["Up to 500 participants", "Unlimited tests", "Advanced analytics", "Priority support", "Custom branding"],
  },
  {
    id: "4",
    name: "Starter Pro",
    description: "Perfect for small businesses",
    priceUSD: 39,
    category: "Professional" as const,
    yearlyDiscountPercent: 20,
    features: ["Up to 100 participants", "15 active tests", "Recruitment tests", "Analytics", "Email support"],
  },
  {
    id: "5",
    name: "Professional",
    description: "Best for growing organizations",
    priceUSD: 79,
    category: "Professional" as const,
    yearlyDiscountPercent: 25,
    features: ["Up to 500 participants", "Unlimited tests", "Recruitment tests", "Advanced analytics", "Priority support"],
  },
];

export default function Signup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const planId = searchParams.get("planId");
  const [isLoading, setIsLoading] = useState(false);

  const selectedPlan = planId ? allPlans.find(p => p.id === planId) : null;

  const [formData, setFormData] = useState({
    organizationName: "",
    profile: selectedPlan?.category || "",
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, profile: selectedPlan.category }));
    }
  }, [selectedPlan]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            role: 'client',
            full_name: formData.fullName,
            organization_name: formData.organizationName,
            profile: formData.profile,
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        if (!data.session) {
          toast({
            title: "Account Created!",
            description: "Please check your email to confirm your account before logging in.",
          });
          navigate("/login");
          return;
        }

        toast({
          title: "Account Created!",
          description: selectedPlan?.isTrial
            ? `Your ${selectedPlan.trialDuration}-day free trial has started. Setting up your dashboard...`
            : "Welcome to LightTest. Setting up your dashboard...",
        });

        // Wait for profile creation with fallback
        try {
          await waitForProfile(data.user.id);
        } catch (profileError) {
          console.error("Signup: Profile creation via trigger failed, attempting manual creation", profileError);

          // Fallback: manually create profile if trigger failed
          try {
            const { error: profileInsertError } = await supabase
              .from('profiles')
              .insert({
                id: data.user.id,
                full_name: formData.fullName,
                role: 'client',
              });

            if (profileInsertError) throw profileInsertError;

            // Also create organization for client
            const { error: orgInsertError } = await supabase
              .from('organizations')
              .insert({
                owner_id: data.user.id,
                name: formData.organizationName,
                plan_profile: formData.profile,
              });

            if (orgInsertError) {
              console.error("Signup: Failed to create organization", orgInsertError);
              // Don't fail signup if org creation fails, user can add it later
            }

            console.log("Signup: Profile and organization created manually");
          } catch (manualError) {
            console.error("Signup: Manual profile creation also failed", manualError);
            throw new Error("Failed to set up your account profile. Please contact support.");
          }
        }

        navigate("/client/dashboard");
      }

    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20 flex-1">
        <div className="container mx-auto px-4">
          <div className={`max-w-6xl mx-auto ${selectedPlan ? 'grid md:grid-cols-2 gap-8' : ''}`}>
            {/* Signup Form */}
            <div className={!selectedPlan ? "max-w-md mx-auto" : ""}>
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl">Create Workspace</CardTitle>
                  <CardDescription>
                    {selectedPlan?.isTrial
                      ? `Start your ${selectedPlan.trialDuration}-day free trial. No credit card required.`
                      : selectedPlan
                        ? `You selected the ${selectedPlan.name} plan. Complete your account setup.`
                        : "Start your 14-day free trial. No credit card required."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="organizationName">Organization Name *</Label>
                      <Input
                        id="organizationName"
                        required
                        placeholder="Acme Inc"
                        value={formData.organizationName}
                        onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="profile">Organization Profile *</Label>
                      <Select
                        value={formData.profile}
                        onValueChange={(value) => setFormData({ ...formData, profile: value })}
                        disabled={(selectedPlan && !selectedPlan.isTrial) || isLoading}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select profile" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Education">Education</SelectItem>
                          <SelectItem value="Professional">Professional / Enterprise</SelectItem>
                        </SelectContent>
                      </Select>
                      {selectedPlan && !selectedPlan.isTrial && (
                        <p className="text-xs text-muted-foreground">
                          Profile is set based on your selected plan
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        required
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="john@acme.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        required
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Creating Account..." : (selectedPlan?.isTrial ? "Start Free Trial" : "Create Account")}
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{" "}
                      <Link to="/login" className="text-primary hover:underline">
                        Log in
                      </Link>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Plan Summary - Only shown when a plan is selected */}
            {selectedPlan && (
              <div>
                <PlanSummaryCard plan={selectedPlan} />
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
