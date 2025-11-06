import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, Activity, AlertCircle, CheckCircle, Clock, Pause } from "lucide-react";

const Sessions = () => {
  const liveSessions = [
    { 
      id: 1, 
      test: "JavaScript Fundamentals", 
      participants: 12, 
      active: 8, 
      completed: 3,
      inProgress: 8,
      notStarted: 1,
      startTime: "14:00",
      duration: "60 min",
      progress: 65
    },
    { 
      id: 2, 
      test: "React Advanced", 
      participants: 20, 
      active: 15, 
      completed: 2,
      inProgress: 15,
      notStarted: 3,
      startTime: "15:30",
      duration: "90 min",
      progress: 35
    },
  ];

  const alerts = [
    { id: 1, type: "warning", message: "Participant #12 has been inactive for 5 minutes", session: "JavaScript Fundamentals" },
    { id: 2, type: "info", message: "3 participants completed early", session: "React Advanced" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Active Sessions</h1>
                <p className="text-muted-foreground mt-1">Monitor live test sessions in real-time</p>
              </div>
              
              <Badge variant="destructive" className="text-base px-4 py-2">
                <Activity className="mr-2 h-4 w-4" />
                {liveSessions.length} Live Sessions
              </Badge>
            </div>

            {/* Overall Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Participants</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">32</div>
                  <p className="text-xs text-muted-foreground mt-1">Across all sessions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Now</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">23</div>
                  <p className="text-xs text-destructive mt-1">Taking tests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground mt-1">Finished early</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Issues</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-xs text-yellow-600 mt-1">Requiring attention</p>
                </CardContent>
              </Card>
            </div>

            {/* Alerts */}
            {alerts.length > 0 && (
              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    Active Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-background">
                        <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{alert.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">Session: {alert.session}</p>
                        </div>
                        <Button size="sm" variant="outline">View</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Live Sessions */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Live Sessions</h2>
              
              {liveSessions.map((session) => (
                <Card key={session.id} className="border-primary/50">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3">
                          <CardTitle>{session.test}</CardTitle>
                          <Badge variant="destructive">
                            <Activity className="mr-1 h-3 w-3" />
                            Live
                          </Badge>
                        </div>
                        <CardDescription className="mt-2">
                          Started at {session.startTime} • Duration: {session.duration}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </Button>
                        <Button size="sm">Full View</Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Overall Progress</span>
                        <span className="font-medium">{session.progress}%</span>
                      </div>
                      <Progress value={session.progress} className="h-2" />
                    </div>

                    {/* Participant Stats */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <Users className="h-8 w-8 text-primary" />
                        <div>
                          <div className="text-2xl font-bold">{session.participants}</div>
                          <div className="text-xs text-muted-foreground">Total</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/10">
                        <Activity className="h-8 w-8 text-blue-600" />
                        <div>
                          <div className="text-2xl font-bold">{session.inProgress}</div>
                          <div className="text-xs text-muted-foreground">In Progress</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                        <div>
                          <div className="text-2xl font-bold">{session.completed}</div>
                          <div className="text-xs text-muted-foreground">Completed</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-500/10">
                        <Clock className="h-8 w-8 text-yellow-600" />
                        <div>
                          <div className="text-2xl font-bold">{session.notStarted}</div>
                          <div className="text-xs text-muted-foreground">Not Started</div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm">View Participants</Button>
                      <Button variant="outline" size="sm">Send Message</Button>
                      <Button variant="outline" size="sm">Export Report</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Sessions;
