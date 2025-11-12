import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Upload, Eye, Mail } from "lucide-react";

export function BrandingSettings() {
  const [visual, setVisual] = useState({
    logoLight: "",
    logoDark: "",
    favicon: "",
    primaryColor: "#2563eb",
    accentColor: "#10b981",
    successColor: "#22c55e",
    errorColor: "#ef4444",
  });

  const [emailTemplates, setEmailTemplates] = useState({
    welcome: "",
    reset: "",
    billing: "",
    support: "",
  });

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `${section} settings have been updated successfully.`,
    });
  };

  const handlePreview = (template: string) => {
    toast({
      title: "Preview",
      description: `Previewing ${template} template...`,
    });
  };

  return (
    <Tabs defaultValue="visual" className="space-y-4">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="visual">Visual Branding</TabsTrigger>
        <TabsTrigger value="email">Email Templates</TabsTrigger>
      </TabsList>

      {/* 4.1 Visual Branding */}
      <TabsContent value="visual">
        <Card>
          <CardHeader>
            <CardTitle>Visual Branding</CardTitle>
            <CardDescription>Customize logos, colors, and visual identity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Logos */}
            <div className="space-y-4">
              <Label>Brand Logos</Label>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">Logo (Light Mode)</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center">
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Logo (Dark Mode)</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center">
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Favicon</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center">
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="space-y-4">
              <Label>Brand Colors</Label>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="primary-color">Primary Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="primary-color"
                      type="color"
                      value={visual.primaryColor}
                      onChange={(e) => setVisual({ ...visual, primaryColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="w-20 h-10"
                    />
                    <Input
                      value={visual.primaryColor}
                      onChange={(e) => setVisual({ ...visual, primaryColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accent-color">Accent Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="accent-color"
                      type="color"
                      value={visual.accentColor}
                      onChange={(e) => setVisual({ ...visual, accentColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="w-20 h-10"
                    />
                    <Input
                      value={visual.accentColor}
                      onChange={(e) => setVisual({ ...visual, accentColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="success-color">Success Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="success-color"
                      type="color"
                      value={visual.successColor}
                      onChange={(e) => setVisual({ ...visual, successColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="w-20 h-10"
                    />
                    <Input
                      value={visual.successColor}
                      onChange={(e) => setVisual({ ...visual, successColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="error-color">Error Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="error-color"
                      type="color"
                      value={visual.errorColor}
                      onChange={(e) => setVisual({ ...visual, errorColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="w-20 h-10"
                    />
                    <Input
                      value={visual.errorColor}
                      onChange={(e) => setVisual({ ...visual, errorColor: e.target.value })}
                      onBlur={() => handleSave("Visual Branding")}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="rounded-lg border p-6 space-y-4">
              <Label>Live Preview</Label>
              <div className="flex gap-4">
                <Button style={{ backgroundColor: visual.primaryColor }}>
                  Primary Button
                </Button>
                <Button style={{ backgroundColor: visual.accentColor }}>
                  Accent Button
                </Button>
                <Button style={{ backgroundColor: visual.successColor }}>
                  Success
                </Button>
                <Button style={{ backgroundColor: visual.errorColor }}>
                  Error
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 4.2 Email Templates */}
      <TabsContent value="email">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Welcome Email</CardTitle>
              <CardDescription>Sent to new users after registration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="welcome-template">Template Content</Label>
                <Textarea
                  id="welcome-template"
                  value={emailTemplates.welcome}
                  onChange={(e) => setEmailTemplates({ ...emailTemplates, welcome: e.target.value })}
                  placeholder="Use variables: {{name}}, {{email}}, {{loginUrl}}"
                  rows={8}
                />
                <p className="text-xs text-muted-foreground">
                  Available variables: {'{{name}}'}, {'{{email}}'}, {'{{loginUrl}}'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handlePreview("Welcome Email")}>
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button variant="outline" onClick={() => handleSave("Welcome Email")}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Test
                </Button>
                <Button onClick={() => handleSave("Welcome Email")}>Save</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Password Reset Email</CardTitle>
              <CardDescription>Sent when users request password reset</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reset-template">Template Content</Label>
                <Textarea
                  id="reset-template"
                  value={emailTemplates.reset}
                  onChange={(e) => setEmailTemplates({ ...emailTemplates, reset: e.target.value })}
                  placeholder="Use variables: {{name}}, {{resetUrl}}, {{expiresIn}}"
                  rows={8}
                />
                <p className="text-xs text-muted-foreground">
                  Available variables: {'{{name}}'}, {'{{resetUrl}}'}, {'{{expiresIn}}'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handlePreview("Password Reset")}>
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button variant="outline" onClick={() => handleSave("Password Reset")}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Test
                </Button>
                <Button onClick={() => handleSave("Password Reset")}>Save</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Billing Notification Email</CardTitle>
              <CardDescription>Sent for payments, invoices, and subscription updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="billing-template">Template Content</Label>
                <Textarea
                  id="billing-template"
                  value={emailTemplates.billing}
                  onChange={(e) => setEmailTemplates({ ...emailTemplates, billing: e.target.value })}
                  placeholder="Use variables: {{name}}, {{amount}}, {{invoiceUrl}}"
                  rows={8}
                />
                <p className="text-xs text-muted-foreground">
                  Available variables: {'{{name}}'}, {'{{amount}}'}, {'{{invoiceUrl}}'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handlePreview("Billing")}>
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button variant="outline" onClick={() => handleSave("Billing")}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Test
                </Button>
                <Button onClick={() => handleSave("Billing")}>Save</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Support Response Email</CardTitle>
              <CardDescription>Sent when responding to support tickets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="support-template">Template Content</Label>
                <Textarea
                  id="support-template"
                  value={emailTemplates.support}
                  onChange={(e) => setEmailTemplates({ ...emailTemplates, support: e.target.value })}
                  placeholder="Use variables: {{name}}, {{ticketId}}, {{message}}"
                  rows={8}
                />
                <p className="text-xs text-muted-foreground">
                  Available variables: {'{{name}}'}, {'{{ticketId}}'}, {'{{message}}'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handlePreview("Support")}>
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button variant="outline" onClick={() => handleSave("Support")}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Test
                </Button>
                <Button onClick={() => handleSave("Support")}>Save</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  );
}
