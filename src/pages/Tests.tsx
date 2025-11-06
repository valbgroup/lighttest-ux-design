import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Play, Clock, Users, Calendar, FileText, Settings as SettingsIcon } from "lucide-react";

const Tests = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const tests = [
    { id: 1, name: "JavaScript Fundamentals", questions: 25, duration: "60 min", participants: 45, status: "Published", created: "2024-01-15" },
    { id: 2, name: "React Advanced Concepts", questions: 30, duration: "90 min", participants: 32, status: "Draft", created: "2024-02-01" },
    { id: 3, name: "TypeScript Essentials", questions: 20, duration: "45 min", participants: 28, status: "Archived", created: "2024-01-20" },
  ];

  const sessions = [
    { id: 1, testName: "JavaScript Fundamentals", participants: 12, active: 8, scheduled: "2024-03-15 14:00", status: "Live" },
    { id: 2, testName: "React Advanced Concepts", participants: 20, active: 0, scheduled: "2024-03-18 10:00", status: "Scheduled" },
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
                <h1 className="text-3xl font-bold text-foreground">Test Management</h1>
                <p className="text-muted-foreground mt-1">Build, schedule, and monitor test sessions</p>
              </div>
              
              <Button onClick={() => navigate("/tests/builder")}>
                <Plus className="mr-2 h-4 w-4" />
                Create Test
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Tests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">34</div>
                  <p className="text-xs text-muted-foreground mt-1">+3 this month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-destructive mt-1">Live now</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground mt-1">This week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">127</div>
                  <p className="text-xs text-muted-foreground mt-1">All time</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="tests" className="w-full">
              <TabsList>
                <TabsTrigger value="tests">All Tests</TabsTrigger>
                <TabsTrigger value="sessions">Sessions</TabsTrigger>
                <TabsTrigger value="schedule">Schedule</TabsTrigger>
                <TabsTrigger value="archive">Archive</TabsTrigger>
              </TabsList>

              {/* Tests Tab */}
              <TabsContent value="tests" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Test Library</CardTitle>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search tests..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 w-[300px]"
                          />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid gap-4">
                      {tests.map((test) => (
                        <Card key={test.id} className="transition-all hover:shadow-md">
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <CardTitle className="text-lg">{test.name}</CardTitle>
                                  <Badge variant={
                                    test.status === "Published" ? "default" :
                                    test.status === "Draft" ? "secondary" : "outline"
                                  }>
                                    {test.status}
                                  </Badge>
                                </div>
                                <CardDescription className="mt-2">
                                  Created on {test.created}
                                </CardDescription>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">
                                  <SettingsIcon className="h-4 w-4" />
                                </Button>
                                <Button size="sm" onClick={() => navigate("/tests/session-builder")}>
                                  <Play className="h-4 w-4 mr-2" />
                                  Start Session
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex gap-6 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                <span>{test.questions} questions</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>{test.duration}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                <span>{test.participants} completed</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Sessions Tab */}
              <TabsContent value="sessions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Active & Scheduled Sessions</CardTitle>
                    <CardDescription>Monitor ongoing and upcoming test sessions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sessions.map((session) => (
                        <Card key={session.id}>
                          <CardHeader>
                            <div className="flex justify-between items-start">
                              <div>
                                <CardTitle className="text-base">{session.testName}</CardTitle>
                                <CardDescription className="mt-1">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    {session.scheduled}
                                  </div>
                                </CardDescription>
                              </div>
                              <Badge variant={session.status === "Live" ? "destructive" : "secondary"}>
                                {session.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex gap-6 text-sm">
                              <div>
                                <div className="text-muted-foreground">Participants</div>
                                <div className="font-medium">{session.participants}</div>
                              </div>
                              <div>
                                <div className="text-muted-foreground">Active Now</div>
                                <div className="font-medium">{session.active}</div>
                              </div>
                              {session.status === "Live" && (
                                <div className="ml-auto">
                                  <Button size="sm" onClick={() => navigate("/tests/monitoring")}>
                                    Monitor Session
                                  </Button>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Schedule Tab */}
              <TabsContent value="schedule" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Session Calendar</CardTitle>
                        <CardDescription>Plan and schedule test sessions</CardDescription>
                      </div>
                      <Button onClick={() => navigate("/tests/session-builder")}>
                        <Plus className="mr-2 h-4 w-4" />
                        Schedule Session
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Calendar View</h3>
                      <p className="text-muted-foreground mb-4">View and manage all scheduled sessions</p>
                      <Button variant="outline">Open Calendar</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Archive Tab */}
              <TabsContent value="archive" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Archived Tests</CardTitle>
                    <CardDescription>View completed and archived test sessions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">No archived tests</h3>
                      <p className="text-muted-foreground mb-4">Completed tests will appear here</p>
                      <Button variant="outline" onClick={() => navigate("/tests/archive")}>
                        View Archive
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Tests;
