import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BookOpen, TrendingUp, Award, Clock } from "lucide-react";

const mockScores = [
  { test: "Agile 101", score: 85 },
  { test: "Scrum Basics", score: 92 },
  { test: "Product Mgmt", score: 78 },
  { test: "Leadership", score: 88 },
  { test: "Communication", score: 95 },
];

const upcomingTests = [
  {
    id: 1,
    title: "Advanced Scrum Certification",
    organizer: "Feedna Academy",
    date: "2025-11-15",
    time: "10:00 AM",
  },
  {
    id: 2,
    title: "Product Management Fundamentals",
    organizer: "Qantra",
    date: "2025-11-18",
    time: "2:00 PM",
  },
];

export default function ParticipantDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          Welcome back, Fawzi!
        </h1>
        <p className="text-muted-foreground mt-2">Here's an overview of your test activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.6%</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">+3 from last month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Time Spent</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24h 35m</div>
            <p className="text-xs text-muted-foreground">Across all tests</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Score Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Test Scores</CardTitle>
            <CardDescription>Your performance in the last 5 tests</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockScores}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="test" className="text-xs" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upcoming Tests */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Upcoming Tests</CardTitle>
            <CardDescription>Your scheduled assessments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingTests.map((test) => (
              <div
                key={test.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="space-y-1">
                  <h3 className="font-medium">{test.title}</h3>
                  <p className="text-sm text-muted-foreground">{test.organizer}</p>
                  <p className="text-xs text-muted-foreground">
                    {test.date} at {test.time}
                  </p>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-primary to-purple-600">
                  Start
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Tests Quick List */}
      <Card>
        <CardHeader>
          <CardTitle>Active Tests</CardTitle>
          <CardDescription>Tests in progress or ready to start</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Agile 101", status: "New", organizer: "Feedna Academy" },
              { name: "Scrum Basics", status: "In Progress", organizer: "Qantra" },
              { name: "Time Management", status: "New", organizer: "LightX Global" },
            ].map((test, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
              >
                <div>
                  <h4 className="font-medium">{test.name}</h4>
                  <p className="text-sm text-muted-foreground">{test.organizer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      test.status === "New"
                        ? "bg-primary/10 text-primary"
                        : "bg-orange-500/10 text-orange-500"
                    }`}
                  >
                    {test.status}
                  </span>
                  <Button variant="outline" size="sm">
                    {test.status === "New" ? "Start" : "Continue"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
