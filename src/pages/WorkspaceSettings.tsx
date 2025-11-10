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
import { Building2, Calendar, CreditCard, Bell, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WorkspaceSettings = () => {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Workspace settings have been updated successfully.",
    });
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
                <div className="space-y-2">
                  <Label htmlFor="orgName">Organization Name *</Label>
                  <Input id="orgName" defaultValue="LightX Academy" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="orgProfile">Organization Profile *</Label>
                  <Select defaultValue="professional">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">🎓 Education</SelectItem>
                      <SelectItem value="professional">💼 Professional</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Education profile: Standard Tests only • Professional profile: Standard + Recruitment Tests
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
                      <Input defaultValue="Professional Plan" disabled />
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
                  <p className="text-sm font-medium">Plan Description</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Includes unlimited tests, 100 concurrent sessions, advanced analytics, and priority support.
                  </p>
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
