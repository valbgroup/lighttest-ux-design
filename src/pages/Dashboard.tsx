import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  Plus
} from "lucide-react";

const stats = [
  {
    title: "Active Sessions",
    value: "12",
    change: "+2 today",
    icon: Play,
    trend: "up",
    gradient: "from-primary to-accent"
  },
  {
    title: "Total Tests",
    value: "147",
    change: "+5 this week",
    icon: ClipboardList,
    trend: "up",
    gradient: "from-secondary to-accent"
  },
  {
    title: "QCM Library",
    value: "2,453",
    change: "+89 this month",
    icon: BookOpen,
    trend: "up",
    gradient: "from-accent to-primary"
  },
  {
    title: "Participants",
    value: "1,247",
    change: "+156 this month",
    icon: Users,
    trend: "up",
    gradient: "from-primary to-secondary"
  }
];

const recentSessions = [
  {
    id: 1,
    title: "Python Fundamentals - Final Exam",
    participants: 45,
    status: "active",
    completion: 78,
    timeLeft: "45 min"
  },
  {
    id: 2,
    title: "Advanced JavaScript - Midterm",
    participants: 32,
    status: "active",
    completion: 62,
    timeLeft: "1h 20min"
  },
  {
    id: 3,
    title: "Database Design - Quiz 3",
    participants: 28,
    status: "completed",
    completion: 100,
    timeLeft: "Completed"
  }
];

const quickActions = [
  { label: "Create QCM", icon: BookOpen, href: "/qcm/create" },
  { label: "New Test", icon: ClipboardList, href: "/tests/create" },
  { label: "Schedule Session", icon: Clock, href: "/sessions/schedule" },
  { label: "View Analytics", icon: BarChart3, href: "/analytics" }
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      
      <div className="flex flex-1 w-full">
        <Sidebar />
        
        <main className="flex-1 p-6 space-y-6">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, Professor</h1>
              <p className="text-muted-foreground mt-1">
                Here's what's happening with your tests today
              </p>
            </div>
            <Button className="bg-gradient-to-r from-primary to-accent w-fit">
              <Plus className="h-4 w-4 mr-2" />
              Quick Create
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <div className="flex items-center gap-1 text-sm">
                      <TrendingUp className="h-4 w-4 text-secondary" />
                      <span className="text-secondary font-medium">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-24 flex-col gap-2 hover:bg-primary/5 hover:border-primary/50 transition-all"
                >
                  <action.icon className="h-6 w-6" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </Card>

          {/* Recent Sessions */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Active & Recent Sessions</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              
              <div className="space-y-4">
                {recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{session.title}</h3>
                        <Badge 
                          variant={session.status === "active" ? "destructive" : "secondary"}
                          className={session.status === "active" ? "animate-pulse" : ""}
                        >
                          {session.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {session.participants} participants
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {session.timeLeft}
                        </span>
                      </div>
                      
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{session.completion}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
                            style={{ width: `${session.completion}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    
                    {session.status === "active" && (
                      <Button variant="outline" size="sm">
                        Monitor
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Activity Feed */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Test Published</p>
                    <p className="text-xs text-muted-foreground">React Hooks - Advanced</p>
                    <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New Participants</p>
                    <p className="text-xs text-muted-foreground">15 students enrolled</p>
                    <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">QCM Updated</p>
                    <p className="text-xs text-muted-foreground">Database Normalization</p>
                    <p className="text-xs text-muted-foreground mt-1">Yesterday</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Low Score Alert</p>
                    <p className="text-xs text-muted-foreground">Algorithm Analysis</p>
                    <p className="text-xs text-muted-foreground mt-1">2 days ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
