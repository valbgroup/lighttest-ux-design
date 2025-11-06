import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Search, Filter, Download, FileText, Eye, Calendar, Users, 
  TrendingUp, AlertCircle, CheckCircle, XCircle, ChevronLeft, FileSpreadsheet
} from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useToast } from "@/hooks/use-toast";

interface ArchivedSession {
  id: number;
  name: string;
  date: string;
  tests: string[];
  participants: number;
  completed: number;
  avgScore: number;
  passRate: number;
  duration: string;
  approach: string;
}

interface ParticipantResult {
  id: number;
  name: string;
  email: string;
  score: number;
  passed: boolean;
  duration: string;
  startTime: string;
  endTime: string;
  anomalies: number;
}

const SessionArchive = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSession, setSelectedSession] = useState<ArchivedSession | null>(null);

  const archivedSessions: ArchivedSession[] = [
    { 
      id: 1, 
      name: "Q4 2024 JavaScript Assessment", 
      date: "2024-12-15", 
      tests: ["JavaScript Fundamentals", "React Advanced"], 
      participants: 32, 
      completed: 30, 
      avgScore: 78, 
      passRate: 85,
      duration: "90m",
      approach: "Professional"
    },
    { 
      id: 2, 
      name: "Frontend Developer Screening", 
      date: "2024-12-10", 
      tests: ["HTML/CSS Basics", "JavaScript ES6"], 
      participants: 45, 
      completed: 43, 
      avgScore: 72, 
      passRate: 76,
      duration: "60m",
      approach: "Recruitment"
    },
    { 
      id: 3, 
      name: "Mid-Term Exam - Web Development", 
      date: "2024-12-05", 
      tests: ["TypeScript Essentials"], 
      participants: 28, 
      completed: 28, 
      avgScore: 85, 
      passRate: 93,
      duration: "45m",
      approach: "Education"
    },
    { 
      id: 4, 
      name: "Backend Skills Assessment", 
      date: "2024-11-28", 
      tests: ["Node.js", "Database Design"], 
      participants: 18, 
      completed: 17, 
      avgScore: 81, 
      passRate: 88,
      duration: "120m",
      approach: "Professional"
    },
  ];

  const participantResults: ParticipantResult[] = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", score: 92, passed: true, duration: "38m", startTime: "14:00", endTime: "14:38", anomalies: 0 },
    { id: 2, name: "Bob Smith", email: "bob@example.com", score: 68, passed: false, duration: "45m", startTime: "14:02", endTime: "14:47", anomalies: 2 },
    { id: 3, name: "Carol White", email: "carol@example.com", score: 85, passed: true, duration: "42m", startTime: "14:00", endTime: "14:42", anomalies: 0 },
    { id: 4, name: "David Brown", email: "david@example.com", score: 78, passed: true, duration: "48m", startTime: "14:05", endTime: "14:53", anomalies: 1 },
    { id: 5, name: "Eve Davis", email: "eve@example.com", score: 88, passed: true, duration: "40m", startTime: "14:03", endTime: "14:43", anomalies: 0 },
  ];

  const filteredSessions = archivedSessions.filter(session =>
    session.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    session.tests.some(test => test.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleExport = (format: "PDF" | "Excel" | "CSV", sessionId: number) => {
    toast({
      title: `Exporting ${format}`,
      description: `Preparing your ${format} export...`,
    });
  };

  const getApproachColor = (approach: string) => {
    switch (approach) {
      case "Professional": return "bg-blue-500/10 text-blue-700";
      case "Education": return "bg-green-500/10 text-green-700";
      case "Recruitment": return "bg-purple-500/10 text-purple-700";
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
                  <BreadcrumbPage>Session Archive</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Session Archive</h1>
                <p className="text-muted-foreground mt-1">View and export completed session results</p>
              </div>
              <Button variant="outline" onClick={() => navigate("/tests")}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Tests
              </Button>
            </div>

            {/* Data Retention Banner */}
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Data Retention Policy:</strong> Full session data including participant details, 
                answers, and timestamps are kept for 90 days. After this period, only aggregated statistics 
                and final scores are retained for reporting purposes.
              </AlertDescription>
            </Alert>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{archivedSessions.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Archived</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Participants</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {archivedSessions.reduce((sum, s) => sum + s.participants, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">All time</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.round(archivedSessions.reduce((sum, s) => sum + s.avgScore, 0) / archivedSessions.length)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Across all sessions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pass Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.round(archivedSessions.reduce((sum, s) => sum + s.passRate, 0) / archivedSessions.length)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Overall</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Archived Sessions</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search sessions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-[300px]"
                      />
                    </div>
                    <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session Name</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Tests</TableHead>
                      <TableHead>Participants</TableHead>
                      <TableHead>Avg Score</TableHead>
                      <TableHead>Pass Rate</TableHead>
                      <TableHead>Approach</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSessions.map((session) => (
                      <TableRow key={session.id}>
                        <TableCell>
                          <div className="font-medium">{session.name}</div>
                          <div className="text-xs text-muted-foreground">{session.duration}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="h-3 w-3" />
                            {session.date}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            {session.tests.map((test, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs w-fit">
                                {test}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{session.completed}</span>
                            <span className="text-muted-foreground">/{session.participants}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={session.avgScore >= 70 ? "default" : "secondary"}
                            className="font-semibold"
                          >
                            {session.avgScore}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="font-semibold">{session.passRate}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getApproachColor(session.approach)}>
                            {session.approach}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-1 justify-end">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedSession(session)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleExport("PDF", session.id)}
                            >
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleExport("Excel", session.id)}
                            >
                              <FileSpreadsheet className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleExport("CSV", session.id)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Session Details Dialog */}
      <Dialog open={!!selectedSession} onOpenChange={() => setSelectedSession(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedSession?.name}</DialogTitle>
            <DialogDescription>
              Session held on {selectedSession?.date} • {selectedSession?.duration}
            </DialogDescription>
          </DialogHeader>
          
          {selectedSession && (
            <Tabs defaultValue="participants" className="w-full">
              <TabsList>
                <TabsTrigger value="participants">Participants</TabsTrigger>
                <TabsTrigger value="statistics">Statistics</TabsTrigger>
                <TabsTrigger value="tests">Tests</TabsTrigger>
              </TabsList>

              {/* Participants Tab */}
              <TabsContent value="participants" className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">Participant Results</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedSession.completed} of {selectedSession.participants} completed
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleExport("PDF", selectedSession.id)}>
                      <FileText className="mr-2 h-4 w-4" />
                      Export PDF
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleExport("Excel", selectedSession.id)}>
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      Export Excel
                    </Button>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Time Range</TableHead>
                      <TableHead>Anomalies</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {participantResults.map((participant) => (
                      <TableRow key={participant.id}>
                        <TableCell className="font-medium">{participant.name}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{participant.email}</TableCell>
                        <TableCell>
                          <Badge variant={participant.passed ? "default" : "secondary"}>
                            {participant.score}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {participant.passed ? (
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="h-4 w-4" />
                              <span className="text-sm font-medium">Passed</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-red-600">
                              <XCircle className="h-4 w-4" />
                              <span className="text-sm font-medium">Failed</span>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-sm">{participant.duration}</span>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs text-muted-foreground">
                            {participant.startTime} - {participant.endTime}
                          </div>
                        </TableCell>
                        <TableCell>
                          {participant.anomalies > 0 ? (
                            <Badge variant="destructive">{participant.anomalies}</Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              {/* Statistics Tab */}
              <TabsContent value="statistics" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Average Score</span>
                        <span className="font-semibold">{selectedSession.avgScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Pass Rate</span>
                        <span className="font-semibold">{selectedSession.passRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Completion Rate</span>
                        <span className="font-semibold">
                          {Math.round((selectedSession.completed / selectedSession.participants) * 100)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Participants</span>
                        <span className="font-semibold">{selectedSession.participants}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Score Distribution</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">90-100%</span>
                        <Badge variant="default">2 participants</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">80-89%</span>
                        <Badge variant="default">3 participants</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">70-79%</span>
                        <Badge variant="secondary">1 participant</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Below 70%</span>
                        <Badge variant="secondary">1 participant</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Tests Tab */}
              <TabsContent value="tests" className="space-y-4">
                <div className="space-y-3">
                  {selectedSession.tests.map((test, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                            {index + 1}
                          </div>
                          <div>
                            <CardTitle className="text-base">{test}</CardTitle>
                            <CardDescription>Average score: 82%</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SessionArchive;
