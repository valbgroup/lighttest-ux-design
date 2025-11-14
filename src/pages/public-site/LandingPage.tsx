import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  Users, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe,
  ArrowRight,
  Star,
  FileText,
  Award,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function LandingPage() {
  const [category, setCategory] = useState<"education" | "professional">("professional");

  const allPlans = [
    {
      id: "trial-edu",
      category: "education",
      name: "Education Trial",
      description: "Try LightTest for free - perfect for educators",
      priceUSD: 0,
      isTrial: true,
      trialDuration: 14,
      trialMaxQCM: 30,
      trialMaxTests: 1,
      trialMaxParticipants: 10,
      trialAnalyticsEnabled: false,
      trialRecruitmentEnabled: false,
      yearlyDiscountPercent: 0,
      features: ["14-day free trial", "Up to 10 participants", "1 active test", "30 QCM questions", "Email support"],
      popular: false,
    },
    {
      id: "1",
      category: "education",
      name: "Starter Edu",
      description: "Perfect for schools and small academic teams",
      priceUSD: 29,
      yearlyDiscountPercent: 20,
      features: ["Up to 100 participants", "10 active tests", "Basic analytics", "Email support"],
      popular: false,
    },
    {
      id: "2",
      category: "education",
      name: "Professional Edu",
      description: "Best for growing educational institutions",
      priceUSD: 69,
      yearlyDiscountPercent: 25,
      features: ["Up to 500 participants", "Unlimited tests", "Advanced analytics", "Priority support", "Custom branding"],
      popular: true,
    },
    {
      id: "trial-pro",
      category: "professional",
      name: "Professional Trial",
      description: "Try our professional features risk-free",
      priceUSD: 0,
      isTrial: true,
      trialDuration: 14,
      trialMaxQCM: 50,
      trialMaxTests: 2,
      trialMaxParticipants: 25,
      trialAnalyticsEnabled: true,
      trialRecruitmentEnabled: true,
      yearlyDiscountPercent: 0,
      features: ["14-day free trial", "Up to 25 participants", "2 active tests", "50 QCM questions", "Basic analytics", "Recruitment tests"],
      popular: false,
    },
    {
      id: "4",
      category: "professional",
      name: "Starter Pro",
      description: "Perfect for small businesses",
      priceUSD: 39,
      yearlyDiscountPercent: 20,
      features: ["Up to 100 participants", "15 active tests", "Recruitment tests", "Analytics", "Email support"],
      popular: false,
    },
    {
      id: "5",
      category: "professional",
      name: "Professional",
      description: "Best for growing organizations",
      priceUSD: 79,
      yearlyDiscountPercent: 25,
      features: ["Up to 500 participants", "Unlimited tests", "Recruitment tests", "Advanced analytics", "Priority support"],
      popular: true,
    },
  ];

  const filteredPlans = allPlans.filter(p => p.category === category);

  const getYearlyPrice = (price: number, discountPercent: number) => {
    const discounted = price * (1 - discountPercent / 100);
    return discounted.toFixed(2);
  };

  const features = [
    { icon: FileText, title: "QCM Tests", description: "Multiple choice questions with 4 options" },
    { icon: Award, title: "Certificates", description: "Automatic certificate generation" },
    { icon: Users, title: "Session Management", description: "Plan, monitor, and archive tests" },
    { icon: Shield, title: "Data Protection", description: "GDPR compliant security" },
    { icon: Lock, title: "Anti-Fraud", description: "IP lock and device controls" },
    { icon: BarChart3, title: "Analytics", description: "Real-time performance tracking" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "HR Director",
      company: "TechCorp",
      content: "LightTest has transformed how we conduct our recruitment assessments. The platform is intuitive and powerful.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Training Manager",
      company: "EduLearn",
      content: "The best testing platform we've used. Our students love the interface and we love the analytics.",
      rating: 5,
    },
    {
      name: "Emma Williams",
      role: "CEO",
      company: "SkillBoost",
      content: "Professional, reliable, and feature-rich. Exactly what we needed for our certification programs.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <span className="text-lg font-bold text-primary-foreground">L</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                LightTest
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link to="/signup">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" variant="secondary">
              Trusted by 1000+ organizations
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Create, Manage & Analyze Professional Tests
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              The complete platform for online assessments, recruitment tests, and educational evaluations with advanced analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/register-participant">Register as Participant</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create and manage professional assessments
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <feature.icon className="h-12 w-12 mb-4 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
              Choose the perfect plan for your organization
            </p>
            
            {/* Category Toggle */}
            <ToggleGroup 
              type="single" 
              value={category} 
              onValueChange={(value) => value && setCategory(value as "education" | "professional")}
              className="justify-center"
            >
              <ToggleGroupItem value="education" aria-label="Education plans" className="px-6 py-2">
                🏫 Education
              </ToggleGroupItem>
              <ToggleGroupItem value="professional" aria-label="Professional plans" className="px-6 py-2">
                💼 Professional
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {filteredPlans.map((plan) => (
                <motion.div
                  key={category + plan.id}
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Card className={plan.popular ? "border-primary shadow-lg" : ""}>
                    <CardHeader>
                      {plan.popular && (
                        <Badge className="w-fit mb-2">Most Popular</Badge>
                      )}
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="mt-4">
                        {plan.isTrial ? (
                          <>
                            <div className="mb-2">
                              <span className="text-4xl font-bold text-primary">Free</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {plan.trialDuration} days trial • No credit card required
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="mb-2">
                              <span className="text-4xl font-bold">${plan.priceUSD}</span>
                              <span className="text-muted-foreground">/month</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              <span className="font-semibold">${getYearlyPrice(plan.priceUSD, plan.yearlyDiscountPercent)}/month</span>
                              <span className="opacity-75"> (billed yearly, save {plan.yearlyDiscountPercent}%)</span>
                            </div>
                          </>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        {plan.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                        <Link to={`/signup?planId=${plan.id}`}>
                          {plan.isTrial ? "Start Free Trial" : "Get Started"}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Loved by Teams Worldwide</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what our customers have to say
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <CardDescription className="text-base">"{testimonial.content}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">About LightTest</h2>
            <p className="text-xl text-muted-foreground mb-6">
              LightTest is part of the LightX ecosystem, a suite of professional tools designed to streamline assessments and evaluations for educational institutions and enterprises.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is to make professional testing accessible, secure, and insightful for organizations of all sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Get in Touch</h2>
              <p className="text-xl text-muted-foreground">
                Have questions? We'd love to hear from you.
              </p>
            </div>
            <Card>
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us about your needs..." rows={5} />
                  </div>
                  <Button className="w-full">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                  <span className="text-lg font-bold text-primary-foreground">L</span>
                </div>
                <span className="text-xl font-bold">LightTest</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional testing platform powered by LightX
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
                <li><Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/legal" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link to="/legal" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 LightTest by VAL. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
