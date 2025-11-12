import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { CheckCircle2, TestTube2, RefreshCw, Mail } from "lucide-react";

export function IntegrationsSettings() {
  const [payment, setPayment] = useState({
    provider: "stripe",
    stripePublicKey: "",
    stripeSecretKey: "",
    testMode: true,
  });

  const [database, setDatabase] = useState({
    projectId: "",
    anonKey: "",
    serviceRoleKey: "",
    region: "us-east-1",
  });

  const [oauth, setOauth] = useState({
    googleClientId: "",
    googleClientSecret: "",
    redirectUri: "",
  });

  const [email, setEmail] = useState({
    provider: "sendgrid",
    apiKey: "",
    fromEmail: "noreply@lighttest.dz",
    fromName: "LightTest",
    smtpHost: "",
    smtpPort: "587",
    smtpUser: "",
    smtpPassword: "",
  });

  const [analytics, setAnalytics] = useState({
    provider: "ga4",
    measurementId: "",
    events: {
      pageViews: true,
      userRegistration: true,
      testSubmission: true,
      sessionCreated: true,
    },
  });

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `${section} settings have been updated successfully.`,
    });
  };

  const handleTest = (integration: string) => {
    toast({
      title: "Test connection",
      description: `Testing ${integration} connection...`,
    });
  };

  return (
    <Tabs defaultValue="payment" className="space-y-4">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="payment">Payment</TabsTrigger>
        <TabsTrigger value="database">Database</TabsTrigger>
        <TabsTrigger value="oauth">OAuth</TabsTrigger>
        <TabsTrigger value="email">Email</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
      </TabsList>

      {/* 3.1 Payment Gateway */}
      <TabsContent value="payment">
        <Card>
          <CardHeader>
            <CardTitle>Payment Gateway</CardTitle>
            <CardDescription>Configure payment processing integrations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="payment-provider">Payment Provider</Label>
              <Select value={payment.provider} onValueChange={(value) => {
                setPayment({ ...payment, provider: value });
                handleSave("Payment Gateway");
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stripe">Stripe</SelectItem>
                  <SelectItem value="lemonsqueezy">Lemon Squeezy</SelectItem>
                  <SelectItem value="chargily">Chargily (DZ)</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {payment.provider === "stripe" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="stripe-public">Stripe Publishable Key</Label>
                  <Input
                    id="stripe-public"
                    type="text"
                    value={payment.stripePublicKey}
                    onChange={(e) => setPayment({ ...payment, stripePublicKey: e.target.value })}
                    onBlur={() => handleSave("Payment Gateway")}
                    placeholder="pk_test_..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stripe-secret">Stripe Secret Key</Label>
                  <Input
                    id="stripe-secret"
                    type="password"
                    value={payment.stripeSecretKey}
                    onChange={(e) => setPayment({ ...payment, stripeSecretKey: e.target.value })}
                    onBlur={() => handleSave("Payment Gateway")}
                    placeholder="sk_test_..."
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="test-mode"
                    checked={payment.testMode}
                    onCheckedChange={(checked) => {
                      setPayment({ ...payment, testMode: checked as boolean });
                      handleSave("Payment Gateway");
                    }}
                  />
                  <label htmlFor="test-mode" className="text-sm font-medium">
                    Test Mode (Use test keys for development)
                  </label>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleTest("Stripe")}>
                    <TestTube2 className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                  <Button variant="outline" onClick={() => handleTest("Stripe Sync")}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Sync Products
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* 3.2 Database (Supabase) */}
      <TabsContent value="database">
        <Card>
          <CardHeader>
            <CardTitle>Database Configuration</CardTitle>
            <CardDescription>Connect to your Supabase backend</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="project-id">Project ID</Label>
              <Input
                id="project-id"
                value={database.projectId}
                onChange={(e) => setDatabase({ ...database, projectId: e.target.value })}
                onBlur={() => handleSave("Database")}
                placeholder="your-project-id"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="anon-key">Anon/Public Key</Label>
              <Input
                id="anon-key"
                type="password"
                value={database.anonKey}
                onChange={(e) => setDatabase({ ...database, anonKey: e.target.value })}
                onBlur={() => handleSave("Database")}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="service-key">Service Role Key (Secret)</Label>
              <Input
                id="service-key"
                type="password"
                value={database.serviceRoleKey}
                onChange={(e) => setDatabase({ ...database, serviceRoleKey: e.target.value })}
                onBlur={() => handleSave("Database")}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">Region</Label>
              <Select value={database.region} onValueChange={(value) => {
                setDatabase({ ...database, region: value });
                handleSave("Database");
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                  <SelectItem value="eu-west-1">EU West (Ireland)</SelectItem>
                  <SelectItem value="ap-southeast-1">Asia Pacific (Singapore)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" onClick={() => handleTest("Supabase")}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Test Connection
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 3.3 Authentication (Google OAuth) */}
      <TabsContent value="oauth">
        <Card>
          <CardHeader>
            <CardTitle>OAuth Authentication</CardTitle>
            <CardDescription>Configure Google OAuth for social login</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="google-client-id">Google Client ID</Label>
              <Input
                id="google-client-id"
                value={oauth.googleClientId}
                onChange={(e) => setOauth({ ...oauth, googleClientId: e.target.value })}
                onBlur={() => handleSave("OAuth")}
                placeholder="123456789-abcdefghijklmnop.apps.googleusercontent.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="google-client-secret">Google Client Secret</Label>
              <Input
                id="google-client-secret"
                type="password"
                value={oauth.googleClientSecret}
                onChange={(e) => setOauth({ ...oauth, googleClientSecret: e.target.value })}
                onBlur={() => handleSave("OAuth")}
                placeholder="GOCSPX-..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="redirect-uri">Authorized Redirect URIs</Label>
              <Input
                id="redirect-uri"
                value={oauth.redirectUri}
                onChange={(e) => setOauth({ ...oauth, redirectUri: e.target.value })}
                onBlur={() => handleSave("OAuth")}
                placeholder="https://lighttest.dz/auth/callback"
              />
            </div>

            <Button variant="outline" onClick={() => handleTest("Google OAuth")}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Test OAuth Flow
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 3.4 Email Provider */}
      <TabsContent value="email">
        <Card>
          <CardHeader>
            <CardTitle>Email Provider</CardTitle>
            <CardDescription>Configure email service for notifications and transactional emails</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email-provider">Email Provider</Label>
              <Select value={email.provider} onValueChange={(value) => {
                setEmail({ ...email, provider: value });
                handleSave("Email Provider");
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sendgrid">SendGrid</SelectItem>
                  <SelectItem value="smtp">SMTP (Custom)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {email.provider === "sendgrid" && (
              <div className="space-y-2">
                <Label htmlFor="sendgrid-key">SendGrid API Key</Label>
                <Input
                  id="sendgrid-key"
                  type="password"
                  value={email.apiKey}
                  onChange={(e) => setEmail({ ...email, apiKey: e.target.value })}
                  onBlur={() => handleSave("Email Provider")}
                  placeholder="SG...."
                />
              </div>
            )}

            {email.provider === "smtp" && (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtp-host">SMTP Host</Label>
                    <Input
                      id="smtp-host"
                      value={email.smtpHost}
                      onChange={(e) => setEmail({ ...email, smtpHost: e.target.value })}
                      onBlur={() => handleSave("Email Provider")}
                      placeholder="smtp.gmail.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-port">SMTP Port</Label>
                    <Input
                      id="smtp-port"
                      value={email.smtpPort}
                      onChange={(e) => setEmail({ ...email, smtpPort: e.target.value })}
                      onBlur={() => handleSave("Email Provider")}
                      placeholder="587"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-user">SMTP Username</Label>
                    <Input
                      id="smtp-user"
                      value={email.smtpUser}
                      onChange={(e) => setEmail({ ...email, smtpUser: e.target.value })}
                      onBlur={() => handleSave("Email Provider")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-password">SMTP Password</Label>
                    <Input
                      id="smtp-password"
                      type="password"
                      value={email.smtpPassword}
                      onChange={(e) => setEmail({ ...email, smtpPassword: e.target.value })}
                      onBlur={() => handleSave("Email Provider")}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from-email">From Email</Label>
                <Input
                  id="from-email"
                  type="email"
                  value={email.fromEmail}
                  onChange={(e) => setEmail({ ...email, fromEmail: e.target.value })}
                  onBlur={() => handleSave("Email Provider")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="from-name">From Name</Label>
                <Input
                  id="from-name"
                  value={email.fromName}
                  onChange={(e) => setEmail({ ...email, fromName: e.target.value })}
                  onBlur={() => handleSave("Email Provider")}
                />
              </div>
            </div>

            <Button variant="outline" onClick={() => handleTest("Email")}>
              <Mail className="h-4 w-4 mr-2" />
              Send Test Email
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 3.5 Analytics & Tracking */}
      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>Analytics & Tracking</CardTitle>
            <CardDescription>Configure analytics tracking for user behavior and events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="analytics-provider">Analytics Provider</Label>
              <Select value={analytics.provider} onValueChange={(value) => {
                setAnalytics({ ...analytics, provider: value });
                handleSave("Analytics");
              }}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ga4">Google Analytics 4</SelectItem>
                  <SelectItem value="plausible">Plausible (Privacy-focused)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {analytics.provider === "ga4" && (
              <div className="space-y-2">
                <Label htmlFor="measurement-id">GA4 Measurement ID</Label>
                <Input
                  id="measurement-id"
                  value={analytics.measurementId}
                  onChange={(e) => setAnalytics({ ...analytics, measurementId: e.target.value })}
                  onBlur={() => handleSave("Analytics")}
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
            )}

            <div className="space-y-4">
              <Label>Tracked Events</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="event-pageviews"
                    checked={analytics.events.pageViews}
                    onCheckedChange={(checked) => {
                      setAnalytics({ ...analytics, events: { ...analytics.events, pageViews: checked as boolean } });
                      handleSave("Analytics");
                    }}
                  />
                  <label htmlFor="event-pageviews" className="text-sm font-medium">
                    Page Views
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="event-registration"
                    checked={analytics.events.userRegistration}
                    onCheckedChange={(checked) => {
                      setAnalytics({ ...analytics, events: { ...analytics.events, userRegistration: checked as boolean } });
                      handleSave("Analytics");
                    }}
                  />
                  <label htmlFor="event-registration" className="text-sm font-medium">
                    User Registration
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="event-submission"
                    checked={analytics.events.testSubmission}
                    onCheckedChange={(checked) => {
                      setAnalytics({ ...analytics, events: { ...analytics.events, testSubmission: checked as boolean } });
                      handleSave("Analytics");
                    }}
                  />
                  <label htmlFor="event-submission" className="text-sm font-medium">
                    Test Submission
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="event-session"
                    checked={analytics.events.sessionCreated}
                    onCheckedChange={(checked) => {
                      setAnalytics({ ...analytics, events: { ...analytics.events, sessionCreated: checked as boolean } });
                      handleSave("Analytics");
                    }}
                  />
                  <label htmlFor="event-session" className="text-sm font-medium">
                    Session Created
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
