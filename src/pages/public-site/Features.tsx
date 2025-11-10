import { CheckCircle2, Users, BarChart3, Shield, Zap, Globe, FileText, Award, Lock, Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";

export default function Features() {
  const featureCategories = [
    {
      title: "Test Management",
      features: [
        { icon: FileText, title: "QCM Tests", description: "Multiple choice questions with 4 options" },
        { icon: Award, title: "Certificates", description: "Automatic certificate generation for successful participants" },
        { icon: Users, title: "Session Management", description: "Plan, monitor, and archive test sessions" }
      ]
    },
    {
      title: "Security & Compliance",
      features: [
        { icon: Shield, title: "Data Protection", description: "GDPR compliant with enterprise-grade security" },
        { icon: Lock, title: "Anti-Fraud", description: "IP lock, device lock, and session controls" },
        { icon: Bell, title: "Audit Logs", description: "Complete activity tracking and compliance reporting" }
      ]
    },
    {
      title: "Analytics & Insights",
      features: [
        { icon: BarChart3, title: "Real-Time Analytics", description: "Monitor participant progress and performance" },
        { icon: Zap, title: "Detailed Statistics", description: "Domain scores, time analysis, and skill tracking" },
        { icon: Globe, title: "Export Reports", description: "CSV and PDF exports for all data" }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Platform Features</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create, manage, and analyze professional tests
            </p>
          </div>

          <div className="space-y-16">
            {featureCategories.map((category, idx) => (
              <div key={idx}>
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">{category.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.features.map((feature, fIdx) => (
                    <Card key={fIdx} className="hover-scale">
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
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
