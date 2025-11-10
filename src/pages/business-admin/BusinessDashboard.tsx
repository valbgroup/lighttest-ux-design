import { TrendingUp, TrendingDown, Building2, Users, DollarSign, Ticket } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function BusinessDashboard() {
  const stats = [
    {
      title: "Total Workspaces",
      value: "248",
      change: "+12%",
      trend: "up",
      icon: Building2
    },
    {
      title: "Active Users",
      value: "3,542",
      change: "+8%",
      trend: "up",
      icon: Users
    },
    {
      title: "Monthly Revenue",
      value: "€42,580",
      change: "+23%",
      trend: "up",
      icon: DollarSign
    },
    {
      title: "Support Tickets",
      value: "18",
      change: "-15%",
      trend: "down",
      icon: Ticket
    }
  ];

  const revenueData = [
    { month: "Jan", revenue: 32000 },
    { month: "Feb", revenue: 35000 },
    { month: "Mar", revenue: 38000 },
    { month: "Apr", revenue: 40000 },
    { month: "May", revenue: 41000 },
    { month: "Jun", revenue: 42580 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the LightTest Business Console</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
          
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs flex items-center ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  <TrendIcon className="h-3 w-3 mr-1" />
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>Monthly revenue for the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Workspaces</CardTitle>
            <CardDescription>Latest workspace registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["Acme Corp", "Tech Solutions Inc", "Global Edu Academy", "Innovation Labs", "Smart Training"].map((name, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(Date.now() - idx * 86400000).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-sm text-green-600">Active</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Platform status and performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { metric: "API Response Time", value: "142ms", status: "good" },
                { metric: "Database Load", value: "34%", status: "good" },
                { metric: "Active Sessions", value: "1,245", status: "good" },
                { metric: "Error Rate", value: "0.02%", status: "good" },
                { metric: "Uptime", value: "99.98%", status: "good" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                  <span className="text-sm font-medium">{item.metric}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{item.value}</span>
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
