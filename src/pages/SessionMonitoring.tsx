import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Activity, Users, CheckCircle, AlertTriangle, Clock, ChevronLeft,
  Eye, Flag, PlusCircle, StopCircle, Pause, Play, AlertCircle, MonitorStop
} from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

interface Participant {
  id: number;
  name: string;
  email: string;
  status: "In Progress" | "Completed" | "Not Started" | "Abandoned";
  progress: number;
  currentQuestion: number;
  totalQuestions: number;
  score: number | null;
  startTime: string;
  elapsed: string;
  flagged: boolean;
}

interface Anomaly {
  id: number;
  participantName: string;
  type: "IP Change" | "Device Change" | "Rapid Answers" | "Focus Lost" | "Suspicious Pattern";
  description: string;
  timestamp: string;
  severity: "low" | "medium" | "high";
}

const SessionMonitoring = () => {
  const navigate = useNavigate();
  const [refreshInterval, setRefreshInterval] = useState("10");
  const [timeElapsed, setTimeElapsed] = useState(1847); // seconds
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);

  const sessionInfo = {
    name: "Q4 2024 JavaScript Assessment",
    startTime: "14:00",
    duration: 90,
    tests: ["JavaScript Fundamentals", "React Advanced"],
  };

  const participants: Participant[] = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", status: "In Progress", progress: 75, currentQuestion: 19, totalQuestions: 25, score: null, startTime: "14:00", elapsed: "45m", flagged: false },
    { id: 2, name: "Bob Smith", email: "bob@example.com", status: "In Progress", progress: 60, currentQuestion: 15, totalQuestions: 25, score: null, startTime: "14:02", elapsed: "43m", flagged: true },
    { id: 3, name: "Carol White", email: "carol@example.com", status: "Completed", progress: 100, currentQuestion: 25, totalQuestions: 25, score: 92, startTime: "14:00", elapsed: "38m", flagged: false },
    { id: 4, name: "David Brown", email: "david@example.com", status: "In Progress", progress: 45, currentQuestion: 11, totalQuestions: 25, score: null, startTime: "14:05", elapsed: "40m", flagged: false },
    { id: 5, name: "Eve Davis", email: "eve@example.com", status: "Not Started", progress: 0, currentQuestion: 0, totalQuestions: 25, score: null, startTime: "-", elapsed: "0m", flagged: false },
    { id: 6, name: "Frank Miller", email: "frank@example.com", status: "Abandoned", progress: 20, currentQuestion: 5, totalQuestions: 25, score: null, startTime: "14:03", elapsed: "15m", flagged: true },
  ];

  const anomalies: Anomaly[] = [
    { id: 1, participantName: "Bob Smith", type: "Rapid Answers", description: "Answered 5 questions in under 30 seconds", timestamp: "14:25", severity: "high" },
    { id: 2, participantName: "Frank Miller", type: "Focus Lost", description: "Tab switched 8 times during session", timestamp: "14:18", severity: "medium" },
    { id: 3, participantName: "Bob Smith", type: "IP Change", description: "IP address changed during test", timestamp: "14:12", severity: "high" },
    { id: 4, participantName: "David Brown", type: "Focus Lost", description: "Session inactive for 3 minutes", timestamp: "14:20", severity: "low" },
  ];

  const stats = {
    total: participants.length,
    inProgress: participants.filter(p => p.status === "In Progress").length,
    completed: participants.filter(p => p.status === "Completed").length,
    notStarted: participants.filter(p => p.status === "Not Started").length,
    abandoned: participants.filter(p => p.status === "Abandoned").length,
    avgProgress: Math.round(participants.reduce((sum, p) => sum + p.progress, 0) / participants.length),
    flagged: participants.filter(p => p.flagged).length,
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress": return "bg-blue-500/10 text-blue-700";
      case "Completed": return "bg-green-500/10 text-green-700";
      case "Not Started": return "bg-yellow-500/10 text-yellow-700";
      case "Abandoned": return "bg-red-500/10 text-red-700";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-red-500/10 text-red-700 border-red-500/50";
      case "medium": return "bg-yellow-500/10 text-yellow-700 border-yellow-500/50";
      case "low": return "bg-blue-500/10 text-blue-700 border-blue-500/50";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/tests">Test Management</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Session Monitoring</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold text-foreground">{sessionInfo.name}</h1>
                  <Badge variant="destructive" className="animate-pulse">
                    <Activity className="mr-1 h-3 w-3" />
                    Live
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Started at {sessionInfo.startTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Duration: {sessionInfo.duration}m
                  </div>
                  <div className="flex items-center gap-1 font-mono text-lg font-semibold text-foreground">
                    <Clock className="h-5 w-5" />
                    {formatTime(timeElapsed)}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Select value={refreshInterval} onValueChange={setRefreshInterval}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Refresh every 5s</SelectItem>
                    <SelectItem value="10">Refresh every 10s</SelectItem>
                    <SelectItem value="30">Refresh every 30s</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Pause className="mr-2 h-4 w-4" />
                  Pause Session
                </Button>
                <Button variant="outline" onClick={() => navigate("/tests")}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Exit
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <div className="text-2xl font-bold">{stats.total}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-500/50 bg-blue-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                    <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/50 bg-green-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Not Started</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <div className="text-2xl font-bold text-yellow-600">{stats.notStarted}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-red-500/50 bg-red-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Abandoned</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <MonitorStop className="h-5 w-5 text-red-600" />
                    <div className="text-2xl font-bold text-red-600">{stats.abandoned}</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.avgProgress}%</div>
                  <Progress value={stats.avgProgress} className="h-1 mt-2" />
                </CardContent>
              </Card>

              <Card className="border-red-500/50 bg-red-500/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Flagged</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Flag className="h-5 w-5 text-red-600" />
                    <div className="text-2xl font-bold text-red-600">{stats.flagged}</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <Tabs defaultValue="participants" className="w-full">
              <TabsList>
                <TabsTrigger value="participants">
                  <Users className="mr-2 h-4 w-4" />
                  Participants
                </TabsTrigger>
                <TabsTrigger value="anomalies">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Anomalies
                  {anomalies.length > 0 && (
                    <Badge variant="destructive" className="ml-2 h-5 px-2 text-xs">
                      {anomalies.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="overview">
                  <Activity className="mr-2 h-4 w-4" />
                  Overview
                </TabsTrigger>
              </TabsList>

              {/* Participants Tab */}
              <TabsContent value="participants" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Participant Status</CardTitle>
                    <CardDescription>Real-time monitoring of all participants</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Progress</TableHead>
                          <TableHead>Question</TableHead>
                          <TableHead>Score</TableHead>
                          <TableHead>Elapsed</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {participants.map((participant) => (
                          <TableRow key={participant.id} className={participant.flagged ? "bg-red-500/5" : ""}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {participant.flagged && <Flag className="h-4 w-4 text-red-600" />}
                                <div>
                                  <div className="font-medium">{participant.name}</div>
                                  <div className="text-xs text-muted-foreground">{participant.email}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(participant.status)}>
                                {participant.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span>{participant.progress}%</span>
                                </div>
                                <Progress value={participant.progress} className="h-2 w-24" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm">{participant.currentQuestion}/{participant.totalQuestions}</span>
                            </TableCell>
                            <TableCell>
                              {participant.score !== null ? (
                                <Badge variant={participant.score >= 70 ? "default" : "secondary"}>
                                  {participant.score}%
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </TableCell>
                            <TableCell>
                              <span className="text-sm font-mono">{participant.elapsed}</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSelectedParticipant(participant)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {!participant.flagged && (
                                  <Button variant="ghost" size="sm">
                                    <Flag className="h-4 w-4" />
                                  </Button>
                                )}
                                {participant.status === "In Progress" && (
                                  <>
                                    <Button variant="ghost" size="sm" title="Extend time">
                                      <PlusCircle className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" title="Stop session">
                                      <StopCircle className="h-4 w-4" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Anomalies Tab */}
              <TabsContent value="anomalies" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Anomalies</CardTitle>
                    <CardDescription>Suspicious activities and integrity alerts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {anomalies.map((anomaly) => (
                        <Card key={anomaly.id} className={`border ${getSeverityColor(anomaly.severity)}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3 flex-1">
                                <AlertCircle className="h-5 w-5 mt-0.5" />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold">{anomaly.participantName}</span>
                                    <Badge variant="outline" className="text-xs">{anomaly.type}</Badge>
                                    <Badge 
                                      variant={anomaly.severity === "high" ? "destructive" : "secondary"}
                                      className="text-xs"
                                    >
                                      {anomaly.severity}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{anomaly.description}</p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    <Clock className="inline h-3 w-3 mr-1" />
                                    {anomaly.timestamp}
                                  </p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                Review
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Session Tests</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {sessionInfo.tests.map((test, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                            <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                              {index + 1}
                            </div>
                            <span className="font-medium">{test}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Session Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Completion Rate</span>
                          <span className="font-semibold">
                            {Math.round((stats.completed / stats.total) * 100)}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Average Time</span>
                          <span className="font-semibold">42 minutes</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Average Score</span>
                          <span className="font-semibold">85%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Anomalies Detected</span>
                          <span className="font-semibold text-red-600">{anomalies.length}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {/* Participant Details Dialog */}
      <Dialog open={!!selectedParticipant} onOpenChange={() => setSelectedParticipant(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Participant Details</DialogTitle>
            <DialogDescription>Real-time session information</DialogDescription>
          </DialogHeader>
          
          {selectedParticipant && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Name</Label>
                  <p className="font-semibold">{selectedParticipant.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <p className="font-semibold">{selectedParticipant.email}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge className={getStatusColor(selectedParticipant.status)}>
                    {selectedParticipant.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-muted-foreground">Progress</Label>
                  <div className="flex items-center gap-2">
                    <Progress value={selectedParticipant.progress} className="h-2 flex-1" />
                    <span className="font-semibold">{selectedParticipant.progress}%</span>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Current Question</Label>
                  <p className="font-semibold">
                    {selectedParticipant.currentQuestion}/{selectedParticipant.totalQuestions}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Time Elapsed</Label>
                  <p className="font-semibold">{selectedParticipant.elapsed}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Extend Time
                </Button>
                <Button variant="outline" className="flex-1">
                  <Flag className="mr-2 h-4 w-4" />
                  Flag Participant
                </Button>
                <Button variant="destructive" className="flex-1">
                  <StopCircle className="mr-2 h-4 w-4" />
                  Stop Session
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SessionMonitoring;
