import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Upload, Eye, AlertCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function GeneralSettings() {
  const [platformInfo, setPlatformInfo] = useState({
    name: "LightTest",
    description: "Professional testing platform by VAL",
    logoLight: "",
    logoDark: "",
  });

  const [systemDefaults, setSystemDefaults] = useState({
    language: "en",
    timezone: "Africa/Algiers",
    currency: "DZD",
    dateFormat: "DD/MM/YYYY",
  });

  const [supportContact, setSupportContact] = useState({
    email: "support@lighttest.dz",
    phone: "+213 XXX XXX XXX",
    businessHours: "Mon-Fri, 9AM-6PM",
    helpCenterUrl: "https://help.lighttest.dz",
  });

  const [maintenance, setMaintenance] = useState({
    enabled: false,
    message: "We're performing scheduled maintenance. We'll be back soon!",
    startTime: "",
    endTime: "",
  });

  const [legal, setLegal] = useState({
    companyId: "VAL-001-2024",
    gdprRetention: "365",
    privacyUrl: "/legal/privacy",
    termsUrl: "/legal/terms",
    cookiesUrl: "/legal/cookies",
  });

  const [documents, setDocuments] = useState({
    privacy: "",
    terms: "",
    cookies: "",
  });

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `${section} settings have been updated successfully.`,
    });
  };

  return (
    <Tabs defaultValue="platform" className="space-y-4">
      <TabsList className="grid w-full grid-cols-6">
        <TabsTrigger value="platform">Platform Info</TabsTrigger>
        <TabsTrigger value="defaults">System Defaults</TabsTrigger>
        <TabsTrigger value="support">Support Contact</TabsTrigger>
        <TabsTrigger value="maintenance">Maintenance Mode</TabsTrigger>
        <TabsTrigger value="legal">Legal & Compliance</TabsTrigger>
        <TabsTrigger value="documents">Legal Documents</TabsTrigger>
      </TabsList>

      {/* 1.1 Platform Info */}
      <TabsContent value="platform">
        <Card>
          <CardHeader>
            <CardTitle>Platform Information</CardTitle>
            <CardDescription>Configure your platform's basic information and branding assets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="platform-name">Platform Name</Label>
                <Input
                  id="platform-name"
                  value={platformInfo.name}
                  onChange={(e) => setPlatformInfo({ ...platformInfo, name: e.target.value })}
                  onBlur={() => handleSave("Platform Info")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="platform-desc">Description</Label>
                <Input
                  id="platform-desc"
                  value={platformInfo.description}
                  onChange={(e) => setPlatformInfo({ ...platformInfo, description: e.target.value })}
                  onBlur={() => handleSave("Platform Info")}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Logo (Light Mode)</Label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                  {platformInfo.logoLight && (
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Logo (Dark Mode)</Label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                  {platformInfo.logoDark && (
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 1.2 System Defaults */}
      <TabsContent value="defaults">
        <Card>
          <CardHeader>
            <CardTitle>System Defaults</CardTitle>
            <CardDescription>Set default language, timezone, currency and date format</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="language">Default Language</Label>
                <Select value={systemDefaults.language} onValueChange={(value) => {
                  setSystemDefaults({ ...systemDefaults, language: value });
                  handleSave("System Defaults");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="ar">العربية</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Default Timezone</Label>
                <Select value={systemDefaults.timezone} onValueChange={(value) => {
                  setSystemDefaults({ ...systemDefaults, timezone: value });
                  handleSave("System Defaults");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Africa/Algiers">Africa/Algiers (UTC+1)</SelectItem>
                    <SelectItem value="Europe/Paris">Europe/Paris (UTC+1)</SelectItem>
                    <SelectItem value="UTC">UTC (UTC+0)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Default Currency</Label>
                <Select value={systemDefaults.currency} onValueChange={(value) => {
                  setSystemDefaults({ ...systemDefaults, currency: value });
                  handleSave("System Defaults");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DZD">DZD (Algerian Dinar)</SelectItem>
                    <SelectItem value="USD">USD (US Dollar)</SelectItem>
                    <SelectItem value="EUR">EUR (Euro)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateFormat">Date Format</Label>
                <Select value={systemDefaults.dateFormat} onValueChange={(value) => {
                  setSystemDefaults({ ...systemDefaults, dateFormat: value });
                  handleSave("System Defaults");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 1.3 Support Contact */}
      <TabsContent value="support">
        <Card>
          <CardHeader>
            <CardTitle>Support Contact</CardTitle>
            <CardDescription>Configure support contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="support-email">Support Email</Label>
                <Input
                  id="support-email"
                  type="email"
                  value={supportContact.email}
                  onChange={(e) => setSupportContact({ ...supportContact, email: e.target.value })}
                  onBlur={() => handleSave("Support Contact")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-phone">Support Phone</Label>
                <Input
                  id="support-phone"
                  value={supportContact.phone}
                  onChange={(e) => setSupportContact({ ...supportContact, phone: e.target.value })}
                  onBlur={() => handleSave("Support Contact")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business-hours">Business Hours</Label>
                <Input
                  id="business-hours"
                  value={supportContact.businessHours}
                  onChange={(e) => setSupportContact({ ...supportContact, businessHours: e.target.value })}
                  onBlur={() => handleSave("Support Contact")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="help-center">Help Center URL</Label>
                <Input
                  id="help-center"
                  value={supportContact.helpCenterUrl}
                  onChange={(e) => setSupportContact({ ...supportContact, helpCenterUrl: e.target.value })}
                  onBlur={() => handleSave("Support Contact")}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 1.4 Maintenance Mode */}
      <TabsContent value="maintenance">
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Mode</CardTitle>
            <CardDescription>Enable maintenance mode to temporarily restrict access to the platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">When enabled, users will see a maintenance message</p>
              </div>
              <Switch
                checked={maintenance.enabled}
                onCheckedChange={(checked) => {
                  setMaintenance({ ...maintenance, enabled: checked });
                  handleSave("Maintenance Mode");
                }}
              />
            </div>

            {maintenance.enabled && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="maintenance-message">Maintenance Message</Label>
                  <Textarea
                    id="maintenance-message"
                    value={maintenance.message}
                    onChange={(e) => setMaintenance({ ...maintenance, message: e.target.value })}
                    onBlur={() => handleSave("Maintenance Mode")}
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="start-time">Start Time</Label>
                    <Input
                      id="start-time"
                      type="datetime-local"
                      value={maintenance.startTime}
                      onChange={(e) => setMaintenance({ ...maintenance, startTime: e.target.value })}
                      onBlur={() => handleSave("Maintenance Mode")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-time">End Time</Label>
                    <Input
                      id="end-time"
                      type="datetime-local"
                      value={maintenance.endTime}
                      onChange={(e) => setMaintenance({ ...maintenance, endTime: e.target.value })}
                      onBlur={() => handleSave("Maintenance Mode")}
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-muted p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Preview</p>
                    <p className="text-sm text-muted-foreground">{maintenance.message}</p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* 1.5 Legal & Compliance */}
      <TabsContent value="legal">
        <Card>
          <CardHeader>
            <CardTitle>Legal & Compliance</CardTitle>
            <CardDescription>Configure legal information and compliance settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="company-id">Company Registration ID</Label>
                <Input
                  id="company-id"
                  value={legal.companyId}
                  onChange={(e) => setLegal({ ...legal, companyId: e.target.value })}
                  onBlur={() => handleSave("Legal & Compliance")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gdpr-retention">GDPR Data Retention (days)</Label>
                <Input
                  id="gdpr-retention"
                  type="number"
                  value={legal.gdprRetention}
                  onChange={(e) => setLegal({ ...legal, gdprRetention: e.target.value })}
                  onBlur={() => handleSave("Legal & Compliance")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="privacy-url">Privacy Policy URL</Label>
                <Input
                  id="privacy-url"
                  value={legal.privacyUrl}
                  onChange={(e) => setLegal({ ...legal, privacyUrl: e.target.value })}
                  onBlur={() => handleSave("Legal & Compliance")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terms-url">Terms of Service URL</Label>
                <Input
                  id="terms-url"
                  value={legal.termsUrl}
                  onChange={(e) => setLegal({ ...legal, termsUrl: e.target.value })}
                  onBlur={() => handleSave("Legal & Compliance")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cookies-url">Cookie Policy URL</Label>
                <Input
                  id="cookies-url"
                  value={legal.cookiesUrl}
                  onChange={(e) => setLegal({ ...legal, cookiesUrl: e.target.value })}
                  onBlur={() => handleSave("Legal & Compliance")}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 1.6 Legal Documents Content */}
      <TabsContent value="documents">
        <Card>
          <CardHeader>
            <CardTitle>Legal Documents Content</CardTitle>
            <CardDescription>Edit the content of your legal documents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="privacy-content">Privacy Policy</Label>
                <Textarea
                  id="privacy-content"
                  value={documents.privacy}
                  onChange={(e) => setDocuments({ ...documents, privacy: e.target.value })}
                  placeholder="Enter your privacy policy content..."
                  rows={6}
                />
                <Button variant="outline" size="sm" className="mt-2">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="terms-content">Terms of Service</Label>
                <Textarea
                  id="terms-content"
                  value={documents.terms}
                  onChange={(e) => setDocuments({ ...documents, terms: e.target.value })}
                  placeholder="Enter your terms of service content..."
                  rows={6}
                />
                <Button variant="outline" size="sm" className="mt-2">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cookies-content">Cookie Policy</Label>
                <Textarea
                  id="cookies-content"
                  value={documents.cookies}
                  onChange={(e) => setDocuments({ ...documents, cookies: e.target.value })}
                  placeholder="Enter your cookie policy content..."
                  rows={6}
                />
                <Button variant="outline" size="sm" className="mt-2">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>

              <Button onClick={() => handleSave("Legal Documents")}>
                Save All Documents
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
