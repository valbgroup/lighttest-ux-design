import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Info, Plus, Trash2 } from "lucide-react";

export function SecuritySettings() {
  const [auth, setAuth] = useState({
    twoFactorEnabled: false,
    methods: { email: true, app: false, sms: false },
  });

  const [password, setPassword] = useState({
    minLength: "8",
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
    expirationDays: "90",
    preventReuse: "5",
  });

  const [session, setSession] = useState({
    idleTimeout: "30",
    absoluteDuration: "480",
    maxConcurrent: "3",
  });

  const [loginSecurity, setLoginSecurity] = useState({
    maxFailedAttempts: "5",
    lockoutDuration: "30",
    ipRateLimit: "10",
  });

  const [ipWhitelist, setIpWhitelist] = useState<string[]>(["192.168.1.1", "10.0.0.1"]);
  const [ipBlacklist, setIpBlacklist] = useState<string[]>(["203.0.113.0"]);

  const [audit, setAudit] = useState({
    authenticationLogs: true,
    adminActionsLogs: true,
    dataAccessLogs: true,
    retentionDays: "365",
    autoExport: false,
    exportSchedule: "monthly",
  });

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `${section} settings have been updated successfully.`,
    });
  };

  return (
    <Tabs defaultValue="authentication" className="space-y-4">
      <TabsList className="grid w-full grid-cols-6">
        <TabsTrigger value="authentication">Authentication</TabsTrigger>
        <TabsTrigger value="password">Password Policy</TabsTrigger>
        <TabsTrigger value="session">Session</TabsTrigger>
        <TabsTrigger value="login">Login Security</TabsTrigger>
        <TabsTrigger value="access">IP & Device</TabsTrigger>
        <TabsTrigger value="audit">Audit & Logging</TabsTrigger>
      </TabsList>

      {/* 2.1 Authentication */}
      <TabsContent value="authentication">
        <Card>
          <CardHeader>
            <CardTitle>Authentication Settings</CardTitle>
            <CardDescription>Configure two-factor authentication and methods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Two-Factor Authentication (2FA)</Label>
                <p className="text-sm text-muted-foreground">Require 2FA for all users</p>
              </div>
              <Switch
                checked={auth.twoFactorEnabled}
                onCheckedChange={(checked) => {
                  setAuth({ ...auth, twoFactorEnabled: checked });
                  handleSave("Authentication");
                }}
              />
            </div>

            {auth.twoFactorEnabled && (
              <div className="space-y-4 pl-4 border-l-2 border-primary/20">
                <Label>Allowed 2FA Methods</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="method-email"
                      checked={auth.methods.email}
                      onCheckedChange={(checked) => {
                        setAuth({ ...auth, methods: { ...auth.methods, email: checked as boolean } });
                        handleSave("Authentication");
                      }}
                    />
                    <label htmlFor="method-email" className="text-sm font-medium">
                      Email OTP
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="method-app"
                      checked={auth.methods.app}
                      onCheckedChange={(checked) => {
                        setAuth({ ...auth, methods: { ...auth.methods, app: checked as boolean } });
                        handleSave("Authentication");
                      }}
                    />
                    <label htmlFor="method-app" className="text-sm font-medium">
                      Authenticator App (Google Authenticator, Authy)
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="method-sms"
                      checked={auth.methods.sms}
                      onCheckedChange={(checked) => {
                        setAuth({ ...auth, methods: { ...auth.methods, sms: checked as boolean } });
                        handleSave("Authentication");
                      }}
                    />
                    <label htmlFor="method-sms" className="text-sm font-medium">
                      SMS (Coming Soon)
                    </label>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* 2.2 Password Policy */}
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Password Policy</CardTitle>
            <CardDescription>Configure password requirements and security rules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="min-length">Minimum Length</Label>
                <Input
                  id="min-length"
                  type="number"
                  value={password.minLength}
                  onChange={(e) => setPassword({ ...password, minLength: e.target.value })}
                  onBlur={() => handleSave("Password Policy")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiration">Password Expiration (days)</Label>
                <Input
                  id="expiration"
                  type="number"
                  value={password.expirationDays}
                  onChange={(e) => setPassword({ ...password, expirationDays: e.target.value })}
                  onBlur={() => handleSave("Password Policy")}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Password Complexity Requirements</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="require-uppercase"
                    checked={password.requireUppercase}
                    onCheckedChange={(checked) => {
                      setPassword({ ...password, requireUppercase: checked as boolean });
                      handleSave("Password Policy");
                    }}
                  />
                  <label htmlFor="require-uppercase" className="text-sm font-medium">
                    Require uppercase letters (A-Z)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="require-lowercase"
                    checked={password.requireLowercase}
                    onCheckedChange={(checked) => {
                      setPassword({ ...password, requireLowercase: checked as boolean });
                      handleSave("Password Policy");
                    }}
                  />
                  <label htmlFor="require-lowercase" className="text-sm font-medium">
                    Require lowercase letters (a-z)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="require-numbers"
                    checked={password.requireNumbers}
                    onCheckedChange={(checked) => {
                      setPassword({ ...password, requireNumbers: checked as boolean });
                      handleSave("Password Policy");
                    }}
                  />
                  <label htmlFor="require-numbers" className="text-sm font-medium">
                    Require numbers (0-9)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="require-special"
                    checked={password.requireSpecialChars}
                    onCheckedChange={(checked) => {
                      setPassword({ ...password, requireSpecialChars: checked as boolean });
                      handleSave("Password Policy");
                    }}
                  />
                  <label htmlFor="require-special" className="text-sm font-medium">
                    Require special characters (!@#$%^&*)
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prevent-reuse">Prevent Password Reuse (last N passwords)</Label>
              <Input
                id="prevent-reuse"
                type="number"
                value={password.preventReuse}
                onChange={(e) => setPassword({ ...password, preventReuse: e.target.value })}
                onBlur={() => handleSave("Password Policy")}
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 2.3 Session Management */}
      <TabsContent value="session">
        <Card>
          <CardHeader>
            <CardTitle>Session Management</CardTitle>
            <CardDescription>Configure session timeout and duration limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="idle-timeout">Idle Timeout (minutes)</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      Users will be logged out after this period of inactivity
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="idle-timeout"
                  type="number"
                  value={session.idleTimeout}
                  onChange={(e) => setSession({ ...session, idleTimeout: e.target.value })}
                  onBlur={() => handleSave("Session Management")}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="absolute-duration">Absolute Duration (minutes)</Label>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      Maximum session duration regardless of activity
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="absolute-duration"
                  type="number"
                  value={session.absoluteDuration}
                  onChange={(e) => setSession({ ...session, absoluteDuration: e.target.value })}
                  onBlur={() => handleSave("Session Management")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="max-concurrent">Max Concurrent Sessions</Label>
                <Input
                  id="max-concurrent"
                  type="number"
                  value={session.maxConcurrent}
                  onChange={(e) => setSession({ ...session, maxConcurrent: e.target.value })}
                  onBlur={() => handleSave("Session Management")}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 2.4 Login Security */}
      <TabsContent value="login">
        <Card>
          <CardHeader>
            <CardTitle>Login Security</CardTitle>
            <CardDescription>Configure failed login attempts and rate limiting</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="max-failed">Max Failed Attempts</Label>
                <Input
                  id="max-failed"
                  type="number"
                  value={loginSecurity.maxFailedAttempts}
                  onChange={(e) => setLoginSecurity({ ...loginSecurity, maxFailedAttempts: e.target.value })}
                  onBlur={() => handleSave("Login Security")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lockout-duration">Lockout Duration (minutes)</Label>
                <Input
                  id="lockout-duration"
                  type="number"
                  value={loginSecurity.lockoutDuration}
                  onChange={(e) => setLoginSecurity({ ...loginSecurity, lockoutDuration: e.target.value })}
                  onBlur={() => handleSave("Login Security")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ip-rate-limit">IP Rate Limit (requests per minute)</Label>
                <Input
                  id="ip-rate-limit"
                  type="number"
                  value={loginSecurity.ipRateLimit}
                  onChange={(e) => setLoginSecurity({ ...loginSecurity, ipRateLimit: e.target.value })}
                  onBlur={() => handleSave("Login Security")}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 2.5 IP & Device Access */}
      <TabsContent value="access">
        <Card>
          <CardHeader>
            <CardTitle>IP & Device Access Control</CardTitle>
            <CardDescription>Manage IP whitelist, blacklist, and device registration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>IP Whitelist</Label>
                <div className="space-y-2">
                  {ipWhitelist.map((ip, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input value={ip} readOnly className="flex-1" />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setIpWhitelist(ipWhitelist.filter((_, i) => i !== index));
                          handleSave("IP & Device Access");
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add IP
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>IP Blacklist</Label>
                <div className="space-y-2">
                  {ipBlacklist.map((ip, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input value={ip} readOnly className="flex-1" />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setIpBlacklist(ipBlacklist.filter((_, i) => i !== index));
                          handleSave("IP & Device Access");
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add IP
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 2.6 Audit & Logging */}
      <TabsContent value="audit">
        <Card>
          <CardHeader>
            <CardTitle>Audit & Logging</CardTitle>
            <CardDescription>Configure audit logs and retention policies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Log Types</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="log-auth"
                    checked={audit.authenticationLogs}
                    onCheckedChange={(checked) => {
                      setAudit({ ...audit, authenticationLogs: checked as boolean });
                      handleSave("Audit & Logging");
                    }}
                  />
                  <label htmlFor="log-auth" className="text-sm font-medium">
                    Authentication Logs (login, logout, 2FA)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="log-admin"
                    checked={audit.adminActionsLogs}
                    onCheckedChange={(checked) => {
                      setAudit({ ...audit, adminActionsLogs: checked as boolean });
                      handleSave("Audit & Logging");
                    }}
                  />
                  <label htmlFor="log-admin" className="text-sm font-medium">
                    Admin Actions (settings changes, user management)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="log-data"
                    checked={audit.dataAccessLogs}
                    onCheckedChange={(checked) => {
                      setAudit({ ...audit, dataAccessLogs: checked as boolean });
                      handleSave("Audit & Logging");
                    }}
                  />
                  <label htmlFor="log-data" className="text-sm font-medium">
                    Data Access (reads, writes, deletes)
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="retention-days">Log Retention (days)</Label>
              <Input
                id="retention-days"
                type="number"
                value={audit.retentionDays}
                onChange={(e) => setAudit({ ...audit, retentionDays: e.target.value })}
                onBlur={() => handleSave("Audit & Logging")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Export Logs</Label>
                <p className="text-sm text-muted-foreground">Automatically export logs on a schedule</p>
              </div>
              <Switch
                checked={audit.autoExport}
                onCheckedChange={(checked) => {
                  setAudit({ ...audit, autoExport: checked });
                  handleSave("Audit & Logging");
                }}
              />
            </div>

            {audit.autoExport && (
              <div className="space-y-2">
                <Label htmlFor="export-schedule">Export Schedule</Label>
                <Select value={audit.exportSchedule} onValueChange={(value) => {
                  setAudit({ ...audit, exportSchedule: value });
                  handleSave("Audit & Logging");
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
