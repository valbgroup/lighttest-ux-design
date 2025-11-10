import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Shield, Lock, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Security = () => {
  const { toast } = useToast();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handlePasswordChange = () => {
    toast({
      title: "Password changed",
      description: "Your password has been updated successfully.",
    });
  };

  const handleTwoFactorToggle = (enabled: boolean) => {
    setTwoFactorEnabled(enabled);
    toast({
      title: enabled ? "2FA enabled" : "2FA disabled",
      description: enabled 
        ? "Two-factor authentication has been activated for your account."
        : "Two-factor authentication has been deactivated.",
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
                  <BreadcrumbPage>Security</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Page Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Settings</h1>
              <p className="text-muted-foreground mt-1">Manage your account security and authentication</p>
            </div>

            {/* Change Password */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  <CardTitle>Change Password</CardTitle>
                </div>
                <CardDescription>Update your password to keep your account secure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password *</Label>
                  <Input id="currentPassword" type="password" placeholder="Enter your current password" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password *</Label>
                  <Input id="newPassword" type="password" placeholder="Enter your new password" />
                  <p className="text-xs text-muted-foreground">
                    Minimum 8 characters, including uppercase, lowercase, and numbers
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password *</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm your new password" />
                </div>

                <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-4">
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                    Security Notice
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    You will need to re-enter your password to confirm sensitive changes.
                    Maximum 3 attempts allowed.
                  </p>
                </div>

                <div className="flex justify-end pt-2">
                  <Button onClick={handlePasswordChange}>Change Password</Button>
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Two-Factor Authentication */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
                </div>
                <CardDescription>Add an extra layer of security to your account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="twoFactor" className="font-medium">
                        Enable Two-Factor Authentication
                      </Label>
                      {twoFactorEnabled && (
                        <Badge variant="default" className="gap-1">
                          <Shield className="h-3 w-3" />
                          Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Protect your account with an additional security step
                    </p>
                  </div>
                  <Switch 
                    id="twoFactor" 
                    checked={twoFactorEnabled}
                    onCheckedChange={handleTwoFactorToggle}
                  />
                </div>

                {twoFactorEnabled && (
                  <div className="space-y-4 animate-in fade-in-50 duration-300">
                    <Label>Authentication Method</Label>
                    
                    <div className="grid gap-3">
                      <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                        <Smartphone className="h-5 w-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">Authenticator App</p>
                          <p className="text-sm text-muted-foreground">
                            Use an app like Google Authenticator or Authy
                          </p>
                        </div>
                        <Badge>Recommended</Badge>
                      </div>

                      <div className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                        <Lock className="h-5 w-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium">SMS Verification</p>
                          <p className="text-sm text-muted-foreground">
                            Receive codes via text message
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-primary/10 p-4">
                      <p className="text-sm font-medium">Setup Instructions</p>
                      <ol className="text-sm text-muted-foreground mt-2 space-y-1 list-decimal list-inside">
                        <li>Download an authenticator app on your mobile device</li>
                        <li>Scan the QR code that will be displayed</li>
                        <li>Enter the verification code to complete setup</li>
                      </ol>
                    </div>

                    <Button className="w-full">Configure 2FA Method</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Security;
