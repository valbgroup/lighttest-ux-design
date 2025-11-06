import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Shield, 
  Zap,
  Users,
  BookOpen,
  Target,
  Play
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: BookOpen,
    title: "QCM Management",
    description: "Create, classify, and version control your questions with intelligent import and preview."
  },
  {
    icon: Target,
    title: "Test Builder",
    description: "Build comprehensive tests with our intuitive wizard. Plan sessions and monitor in real-time."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Three-tier dashboards: Operational, Tactical, and Strategic insights for data-driven decisions."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "RBAC, audit trails, GDPR compliance, and role-based data access control."
  },
  {
    icon: Zap,
    title: "Real-Time Monitoring",
    description: "Track active sessions, participant progress, and performance metrics live."
  },
  {
    icon: Users,
    title: "Multi-Tenant",
    description: "Serve professionals, education institutions, and recruiters from one unified platform."
  }
];

const testimonials = [
  {
    quote: "LightTest transformed how we assess our candidates. The analytics are game-changing.",
    author: "Sarah Chen",
    role: "HR Director, TechCorp",
  },
  {
    quote: "Finally, a testing platform that understands educational needs. Our students love the interface.",
    author: "Dr. Michel Dubois",
    role: "Professor, École Polytechnique",
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <span className="text-lg font-bold text-primary-foreground">L</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              LightTest
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link to="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link to="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild className="bg-gradient-to-r from-primary to-accent">
              <Link to="/auth">Start Free Trial</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container px-6 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge className="w-fit bg-primary/10 text-primary border-primary/20">
              Part of the LightX Suite
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Test Smarter.
                <br />
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Learn Faster.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                The complete platform for online testing and evaluation. Create, deploy, and analyze tests with enterprise-grade analytics and real-time monitoring.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-lg h-12">
                <Link to="/auth">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-12">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">14-day free trial</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
            <Card className="relative p-8 bg-card/80 backdrop-blur border-2">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Sessions</p>
                    <p className="text-3xl font-bold">247</p>
                  </div>
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Play className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Completion Rate</span>
                      <span className="font-medium">94%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[94%] bg-gradient-to-r from-primary to-secondary rounded-full" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="space-y-1">
                      <p className="text-2xl font-bold">12K+</p>
                      <p className="text-xs text-muted-foreground">Tests Created</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold">50K+</p>
                      <p className="text-xs text-muted-foreground">Participants</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold">98%</p>
                      <p className="text-xs text-muted-foreground">Satisfaction</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container px-6 py-16 md:py-24">
        <div className="text-center space-y-4 mb-12">
          <Badge className="w-fit mx-auto bg-secondary/10 text-secondary border-secondary/20">
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need to test</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From question creation to advanced analytics, we've got you covered
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50"
            >
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container px-6 py-16 md:py-24 bg-muted/30">
        <div className="text-center space-y-4 mb-12">
          <Badge className="w-fit mx-auto bg-accent/10 text-accent border-accent/20">
            Testimonials
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">Loved by thousands</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <p className="text-lg mb-4 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-6 py-16 md:py-24">
        <Card className="p-12 text-center bg-gradient-to-br from-primary/5 to-secondary/5 border-2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to transform your testing?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of organizations using LightTest to create better assessments
          </p>
          <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-lg h-12">
            <Link to="/auth">
              Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                  <span className="text-sm font-bold text-primary-foreground">L</span>
                </div>
                <span className="text-lg font-bold">LightTest</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Part of the LightX Micro-SaaS Suite by VAL
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Demo</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Contact</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Support</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Terms</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">GDPR</Link></li>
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
