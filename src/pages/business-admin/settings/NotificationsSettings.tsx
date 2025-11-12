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
import { Bell, Mail, Send, TestTube2 } from "lucide-react";

export function NotificationsSettings() {
  const [rules, setRules] = useState([
    { id: 1, event: "new_ticket", enabled: true, channels: ["email", "dashboard"] },
    { id: 2, event: "payment_received", enabled: true, channels: ["email"] },
    { id: 3, event: "license_expiring", enabled: true, channels: ["email", "dashboard"] },
    { id: 4, event: "new_workspace", enabled: true, channels: ["email"] },
    { id: 5, event: "test_completed", enabled: false, channels: ["dashboard"] },
  ]);

  const [channels, setChannels] = useState({
    email: { enabled: true, address: "admin@lighttest.dz" },
    dashboard: { enabled: true },
    slack: { enabled: false, webhookUrl: "" },
    webhook: { enabled: false, url: "" },
  });

  const [severity, setSeverity] = useState([
    { level: "critical", channels: ["email", "dashboard", "slack"], responseTime: "15" },
    { level: "high", channels: ["email", "dashboard"], responseTime: "60" },
    { level: "normal", channels: ["dashboard"], responseTime: "240" },
    { level: "low", channels: ["dashboard"], responseTime: "480" },
  ]);

  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `${section} settings have been updated successfully.`,
    });
  };

  const handleTest = (channel: string) => {
    toast({
      title: `Testing ${channel}`,
      description: `Sending test notification to ${channel}...`,
    });
  };

  const eventLabels: Record<string, string> = {
    new_ticket: "New Support Ticket",
    payment_received: "Payment Received",
    license_expiring: "License Expiring",
    new_workspace: "New Workspace Created",
    test_completed: "Test Completed by Participant",
  };

  return (
    <Tabs defaultValue="rules" className="space-y-4">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="rules">Notification Rules</TabsTrigger>
        <TabsTrigger value="channels">Channels</TabsTrigger>
        <TabsTrigger value="severity">Severity & Routing</TabsTrigger>
      </TabsList>

      {/* 5.1 Notification Rules */}
      <TabsContent value="rules">
        <Card>
          <CardHeader>
            <CardTitle>Notification Rules</CardTitle>
            <CardDescription>Define which events trigger notifications and through which channels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4 flex-1">
                    <Switch
                      checked={rule.enabled}
                      onCheckedChange={(checked) => {
                        const updated = rules.map((r) =>
                          r.id === rule.id ? { ...r, enabled: checked } : r
                        );
                        setRules(updated);
                        handleSave("Notification Rules");
                      }}
                    />
                    <div className="flex-1">
                      <Label className="font-medium">{eventLabels[rule.event]}</Label>
                      <p className="text-sm text-muted-foreground">Event: {rule.event}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {rule.channels.includes("email") && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                        <Mail className="h-3 w-3" />
                        Email
                      </span>
                    )}
                    {rule.channels.includes("dashboard") && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent/10 text-accent-foreground text-xs">
                        <Bell className="h-3 w-3" />
                        Dashboard
                      </span>
                    )}
                    {rule.channels.includes("slack") && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/10 text-secondary-foreground text-xs">
                        <Send className="h-3 w-3" />
                        Slack
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* 5.2 Notification Channels */}
      <TabsContent value="channels">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Channel</CardTitle>
              <CardDescription>Configure email notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Send notifications via email</p>
                </div>
                <Switch
                  checked={channels.email.enabled}
                  onCheckedChange={(checked) => {
                    setChannels({ ...channels, email: { ...channels.email, enabled: checked } });
                    handleSave("Email Channel");
                  }}
                />
              </div>
              {channels.email.enabled && (
                <div className="space-y-2">
                  <Label htmlFor="email-address">Notification Email Address</Label>
                  <div className="flex gap-2">
                    <Input
                      id="email-address"
                      type="email"
                      value={channels.email.address}
                      onChange={(e) =>
                        setChannels({ ...channels, email: { ...channels.email, address: e.target.value } })
                      }
                      onBlur={() => handleSave("Email Channel")}
                    />
                    <Button variant="outline" onClick={() => handleTest("Email")}>
                      <TestTube2 className="h-4 w-4 mr-2" />
                      Test
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dashboard Channel</CardTitle>
              <CardDescription>Show notifications in the admin dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Dashboard Notifications</Label>
                  <p className="text-sm text-muted-foreground">Show notifications in the dashboard bell icon</p>
                </div>
                <Switch
                  checked={channels.dashboard.enabled}
                  onCheckedChange={(checked) => {
                    setChannels({ ...channels, dashboard: { enabled: checked } });
                    handleSave("Dashboard Channel");
                  }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Slack Integration</CardTitle>
              <CardDescription>Send notifications to Slack workspace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Slack Notifications</Label>
                  <p className="text-sm text-muted-foreground">Post notifications to Slack channel</p>
                </div>
                <Switch
                  checked={channels.slack.enabled}
                  onCheckedChange={(checked) => {
                    setChannels({ ...channels, slack: { ...channels.slack, enabled: checked } });
                    handleSave("Slack Integration");
                  }}
                />
              </div>
              {channels.slack.enabled && (
                <div className="space-y-2">
                  <Label htmlFor="slack-webhook">Slack Webhook URL</Label>
                  <div className="flex gap-2">
                    <Input
                      id="slack-webhook"
                      type="url"
                      value={channels.slack.webhookUrl}
                      onChange={(e) =>
                        setChannels({ ...channels, slack: { ...channels.slack, webhookUrl: e.target.value } })
                      }
                      onBlur={() => handleSave("Slack Integration")}
                      placeholder="https://hooks.slack.com/services/..."
                    />
                    <Button variant="outline" onClick={() => handleTest("Slack")}>
                      <TestTube2 className="h-4 w-4 mr-2" />
                      Test
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Webhook</CardTitle>
              <CardDescription>Send notifications to a custom endpoint</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Webhook Notifications</Label>
                  <p className="text-sm text-muted-foreground">POST notifications to your endpoint</p>
                </div>
                <Switch
                  checked={channels.webhook.enabled}
                  onCheckedChange={(checked) => {
                    setChannels({ ...channels, webhook: { ...channels.webhook, enabled: checked } });
                    handleSave("Webhook");
                  }}
                />
              </div>
              {channels.webhook.enabled && (
                <div className="space-y-2">
                  <Label htmlFor="webhook-url">Webhook URL</Label>
                  <div className="flex gap-2">
                    <Input
                      id="webhook-url"
                      type="url"
                      value={channels.webhook.url}
                      onChange={(e) =>
                        setChannels({ ...channels, webhook: { ...channels.webhook, url: e.target.value } })
                      }
                      onBlur={() => handleSave("Webhook")}
                      placeholder="https://api.example.com/notifications"
                    />
                    <Button variant="outline" onClick={() => handleTest("Webhook")}>
                      <TestTube2 className="h-4 w-4 mr-2" />
                      Test
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      {/* 5.3 Alert Severity & Routing */}
      <TabsContent value="severity">
        <Card>
          <CardHeader>
            <CardTitle>Alert Severity & Routing</CardTitle>
            <CardDescription>Configure notification channels and response times based on severity levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {severity.map((item, index) => (
                <div key={item.level} className="p-4 border rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base capitalize">{item.level} Severity</Label>
                      <p className="text-sm text-muted-foreground">
                        Response Time: {item.responseTime} minutes
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.level === "critical"
                          ? "bg-destructive/10 text-destructive"
                          : item.level === "high"
                          ? "bg-orange-500/10 text-orange-500"
                          : item.level === "normal"
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.level.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm">Notification Channels</Label>
                    <div className="flex flex-wrap gap-2">
                      {["email", "dashboard", "slack", "webhook"].map((channel) => (
                        <div key={channel} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${item.level}-${channel}`}
                            checked={item.channels.includes(channel)}
                            onCheckedChange={(checked) => {
                              const updated = [...severity];
                              if (checked) {
                                updated[index].channels.push(channel);
                              } else {
                                updated[index].channels = updated[index].channels.filter((c) => c !== channel);
                              }
                              setSeverity(updated);
                              handleSave("Severity & Routing");
                            }}
                          />
                          <label htmlFor={`${item.level}-${channel}`} className="text-sm capitalize">
                            {channel}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`response-time-${item.level}`} className="text-sm">
                      Expected Response Time (minutes)
                    </Label>
                    <Input
                      id={`response-time-${item.level}`}
                      type="number"
                      value={item.responseTime}
                      onChange={(e) => {
                        const updated = [...severity];
                        updated[index].responseTime = e.target.value;
                        setSeverity(updated);
                      }}
                      onBlur={() => handleSave("Severity & Routing")}
                      className="w-32"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
