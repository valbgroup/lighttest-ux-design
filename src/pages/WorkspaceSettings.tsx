import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Building2, Calendar, CreditCard, Bell, Shield, Upload, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const WorkspaceSettings = () => {
  const { toast } = useToast();
  const [logo, setLogo] = useState<string>("");

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Workspace settings have been updated successfully.",
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
        toast({
          title: "Logo uploaded",
          description: "Organization logo has been updated successfully.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Mock subscription data
  const subscriptionStartDate = "2024-01-01";
  const subscriptionEndDate = "2025-01-01";
  const remainingDays = Math.ceil((new Date(subscriptionEndDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/workspace/settings">Workspace</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Settings</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Page Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Workspace Settings</h1>
              <p className="text-muted-foreground mt-1">Configure your workspace and subscription</p>
            </div>

            {/* Organization Information */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  <CardTitle>Organization Information</CardTitle>
                </div>
                <CardDescription>Basic information about your organization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Logo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="orgLogo">Organization Logo</Label>
                  <div className="flex items-center gap-4">
                    {logo ? (
                      <div className="h-20 w-20 rounded-lg border-2 border-border overflow-hidden">
                        <img src={logo} alt="Organization logo" className="h-full w-full object-cover" />
                      </div>
                    ) : (
                      <div className="h-20 w-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted/50">
                        <Building2 className="h-8 w-8 text-muted-foreground" />
                      </div>
                    )}
                    <Label htmlFor="logo-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
                        <Upload className="h-4 w-4" />
                        <span>Upload Logo</span>
                      </div>
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleLogoUpload}
                      />
                    </Label>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG or WEBP. Recommended size: 200x200px. Max 2MB.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="orgName">Organization Name *</Label>
                  <Input id="orgName" defaultValue="LightX Academy" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="orgProfile">Organization Profile</Label>
                  <div className="flex items-center gap-2">
                    <Input id="orgProfile" defaultValue="💼 Professional" disabled className="flex-1" />
                    <Badge variant="secondary">Locked</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Profile is defined at subscription and cannot be changed. Contact support to modify.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="superAdmin">Super Admin (Owner)</Label>
                  <div className="flex items-center gap-2">
                    <Input id="superAdmin" defaultValue="John Doe" disabled className="flex-1" />
                    <Badge variant="default" className="gap-1">
                      <Shield className="h-3 w-3" />
                      Owner
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    The Super Admin is the workspace owner and cannot be changed
                  </p>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Subscription Details */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <CardTitle>Subscription Details</CardTitle>
                </div>
                <CardDescription>Your current subscription plan and billing information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Plan Name</Label>
                    <div className="flex items-center gap-2">
                      <Input defaultValue="Professional Plan" disabled className="flex-1" />
                      <Badge variant="default">Active</Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Remaining Days</Label>
                    <div className="flex items-center gap-2">
                      <Input value={`${remainingDays} days`} disabled />
                      {remainingDays < 30 && (
                        <Badge variant="destructive">Expiring Soon</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Subscription Start Date
                      </div>
                    </Label>
                    <Input id="startDate" type="date" defaultValue={subscriptionStartDate} disabled />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Expiration Date
                      </div>
                    </Label>
                    <Input id="endDate" type="date" defaultValue={subscriptionEndDate} disabled />
                  </div>
                </div>

                <div className="rounded-lg bg-muted/50 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium">Plan Description</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Includes unlimited tests, 100 concurrent sessions, advanced analytics, and priority support.
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Upgrade Plan
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <CardTitle>Notification Settings</CardTitle>
                </div>
                <CardDescription>Configure notification preferences for your workspace</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="expiryNotifications" className="font-medium">
                      Subscription Expiry Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive alerts when your subscription is about to expire
                    </p>
                  </div>
                  <Switch id="expiryNotifications" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="sessionNotifications" className="font-medium">
                      Session Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when test sessions start or end
                    </p>
                  </div>
                  <Switch id="sessionNotifications" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="teamNotifications" className="font-medium">
                      Team Activity Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive updates on team member activities
                    </p>
                  </div>
                  <Switch id="teamNotifications" />
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button onClick={handleSave}>Save Changes</Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkspaceSettings;
