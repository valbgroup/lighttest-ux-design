import { Users, Target, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About LightTest</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transforming online assessment with modern technology and user-centric design
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <Card>
              <CardContent className="pt-8 pb-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  LightTest is part of the LightX micro-SaaS suite developed by VAL. Our mission is to 
                  provide educational institutions and enterprises with a powerful, user-friendly platform 
                  for creating and managing online assessments.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Built with modern technology and designed with both organizers and participants in mind, 
                  LightTest combines enterprise-grade security with an intuitive interface that anyone can use.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card>
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To democratize professional online testing and make it accessible to organizations 
                  of all sizes, from small schools to large enterprises.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We believe in transparency, security, and continuous innovation. User privacy 
                  and data protection are at the core of everything we do.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Our Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  A dedicated team of developers, designers, and education technology experts 
                  committed to delivering the best assessment platform.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">Trusted by Organizations Worldwide</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-muted-foreground font-medium">Organization {i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
