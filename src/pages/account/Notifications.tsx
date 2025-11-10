import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Notifications = () => {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Notification settings saved",
      description: "Your notification preferences have been updated.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/account/profile">My Account</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Notifications</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Page Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notification Settings</h1>
              <p className="text-muted-foreground mt-1">Manage your personal notification preferences</p>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <CardTitle>Personal Notifications</CardTitle>
                </div>
                <CardDescription>Choose which notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* New Test Assigned */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="testAssigned" className="font-medium">
                      New Test Assigned
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications when a test is assigned to you
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: Trainers, Participants
                    </p>
                  </div>
                  <Switch id="testAssigned" defaultChecked />
                </div>

                {/* Results Available */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="resultsAvailable" className="font-medium">
                      Results Available
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when test results are published
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: Participants
                    </p>
                  </div>
                  <Switch id="resultsAvailable" defaultChecked />
                </div>

                {/* Upcoming Session */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="upcomingSession" className="font-medium">
                      Upcoming Session Reminder
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive reminders before a test session starts
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: All users
                    </p>
                  </div>
                  <Switch id="upcomingSession" defaultChecked />
                </div>

                {/* System Messages */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="systemMessages" className="font-medium">
                      System Messages
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Important system updates and maintenance notifications
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: All users
                    </p>
                  </div>
                  <Switch id="systemMessages" defaultChecked />
                </div>

                {/* LightX News */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5">
                    <Label htmlFor="lightxNews" className="font-medium">
                      LightX Product Updates
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Stay informed about new features and improvements
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: All users
                    </p>
                  </div>
                  <Switch id="lightxNews" />
                </div>

                <div className="rounded-lg bg-primary/10 p-4 mt-6">
                  <p className="text-sm font-medium">Delivery Methods</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Notifications are delivered via in-app popups and email based on your preferences.
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline">Disable All</Button>
                  <Button onClick={handleSave}>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Notifications;
