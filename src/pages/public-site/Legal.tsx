import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Legal() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Legal Information</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our commitment to transparency and compliance
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="privacy" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
                <TabsTrigger value="terms">Terms of Service</TabsTrigger>
                <TabsTrigger value="cookies">Cookie Policy</TabsTrigger>
              </TabsList>

              <TabsContent value="privacy">
                <Card>
                  <CardHeader>
                    <CardTitle>Privacy Policy</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-sm max-w-none space-y-4">
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                    
                    <h3 className="text-lg font-semibold mt-6">1. Information We Collect</h3>
                    <p className="text-muted-foreground">
                      We collect information that you provide directly to us, including name, email address, 
                      and test performance data. This information is used solely to provide our services.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">2. How We Use Your Information</h3>
                    <p className="text-muted-foreground">
                      Your information is used to provide and improve our services, communicate with you, 
                      and ensure platform security. We never sell your personal data to third parties.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">3. Data Security</h3>
                    <p className="text-muted-foreground">
                      We implement enterprise-grade security measures including encryption, access controls, 
                      and regular security audits to protect your data.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">4. GDPR Compliance</h3>
                    <p className="text-muted-foreground">
                      We are fully GDPR compliant. You have the right to access, correct, or delete your 
                      personal data at any time. Contact us at privacy@lighttest.com for data requests.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">5. Data Retention</h3>
                    <p className="text-muted-foreground">
                      Active session data is retained for 90 days with full details. Historical data may 
                      be kept longer in anonymized form for analytics purposes.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="terms">
                <Card>
                  <CardHeader>
                    <CardTitle>Terms of Service</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-sm max-w-none space-y-4">
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <h3 className="text-lg font-semibold mt-6">1. Acceptance of Terms</h3>
                    <p className="text-muted-foreground">
                      By accessing and using LightTest, you agree to be bound by these Terms of Service 
                      and all applicable laws and regulations.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">2. Service Description</h3>
                    <p className="text-muted-foreground">
                      LightTest provides an online testing platform for educational and recruitment purposes. 
                      We reserve the right to modify or discontinue features with notice.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">3. User Responsibilities</h3>
                    <p className="text-muted-foreground">
                      Users are responsible for maintaining the confidentiality of their accounts, ensuring 
                      content uploaded complies with applicable laws, and using the platform ethically.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">4. Payment Terms</h3>
                    <p className="text-muted-foreground">
                      Subscriptions are billed monthly or annually. Refunds are available within 30 days 
                      of initial purchase. Cancellations take effect at the end of the billing period.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">5. Limitation of Liability</h3>
                    <p className="text-muted-foreground">
                      LightTest is provided "as is" without warranties. We are not liable for indirect, 
                      incidental, or consequential damages arising from platform use.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="cookies">
                <Card>
                  <CardHeader>
                    <CardTitle>Cookie Policy</CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-sm max-w-none space-y-4">
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <h3 className="text-lg font-semibold mt-6">1. What Are Cookies</h3>
                    <p className="text-muted-foreground">
                      Cookies are small text files stored on your device that help us provide and improve 
                      our services. They enable essential features like authentication and preferences.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">2. Types of Cookies We Use</h3>
                    <p className="text-muted-foreground">
                      <strong>Essential Cookies:</strong> Required for platform functionality (login, sessions).<br />
                      <strong>Analytics Cookies:</strong> Help us understand how users interact with our platform.<br />
                      <strong>Preference Cookies:</strong> Remember your settings and choices.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">3. Managing Cookies</h3>
                    <p className="text-muted-foreground">
                      You can control cookies through your browser settings. Note that disabling essential 
                      cookies may affect platform functionality.
                    </p>

                    <h3 className="text-lg font-semibold mt-6">4. Third-Party Cookies</h3>
                    <p className="text-muted-foreground">
                      We use limited third-party services (analytics, payment processing) that may set 
                      their own cookies. These are governed by their respective privacy policies.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
