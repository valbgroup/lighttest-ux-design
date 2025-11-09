import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, MoreVertical, Eye, Edit, Activity, Archive, Trash2, Download, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

export default function RecruitmentSessionManagement() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data
  const sessions = [
    { id: 1, name: "Q1 Dev Hiring", linkedTest: "Senior Developer Assessment", date: "2025-02-20 09:00", participants: 120, status: "Scheduled", antifraud: true },
    { id: 2, name: "Data Team Screening", linkedTest: "Data Analyst Screening", date: "2025-01-25 11:00", participants: 85, status: "Live", antifraud: true },
    { id: 3, name: "Marketing Batch 1", linkedTest: "Marketing Manager Test", date: "2025-01-22 14:00", participants: 45, status: "Completed", antifraud: false },
  ];

  const archivedSessions = [
    { id: 4, name: "Q4 Developer Hiring", linkedTest: "Senior Developer Assessment", date: "2024-12-15 09:00", participants: 150, avgScore: 72, passRate: 68 },
    { id: 5, name: "Analyst Round 2", linkedTest: "Data Analyst Screening", date: "2024-11-30 11:00", participants: 90, avgScore: 79, passRate: 75 },
  ];

  const handleCreateSession = () => {
    navigate("/tests/session-builder?type=recruitment");
  };

  const handleMonitor = (id: number) => {
    navigate(`/tests/monitoring?type=recruitment&id=${id}`);
  };

  const handleEdit = (id: number) => {
    navigate(`/tests/session-builder?type=recruitment&id=${id}`);
  };

  const handleExport = (name: string, format: string) => {
    toast({ title: "Export Started", description: `Exporting "${name}" as ${format.toUpperCase()}...` });
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         session.linkedTest.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || session.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/tests/recruitment">Recruitment Tests</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Session Management</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Recruitment Session Management</h1>
              <p className="text-muted-foreground mt-1">Create, monitor, and archive recruitment sessions with anti-fraud controls</p>
            </div>
            <Button onClick={handleCreateSession} className="gap-2">
              <Plus className="h-4 w-4" />
              Create New Session
            </Button>
          </div>

          <Tabs defaultValue="sessions" className="space-y-6">
            <TabsList>
              <TabsTrigger value="sessions">Active Sessions</TabsTrigger>
              <TabsTrigger value="archive">Archive</TabsTrigger>
            </TabsList>

            {/* Active Sessions Tab */}
            <TabsContent value="sessions" className="space-y-6">
              {/* Filters Card */}
              <Card className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search sessions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="live">Live</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Date Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </Card>

              {/* Sessions Table */}
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session Name</TableHead>
                      <TableHead>Linked Test</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Participants</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Anti-Fraud</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSessions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          No sessions found. Create your first recruitment session to get started.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredSessions.map((session) => (
                        <TableRow key={session.id}>
                          <TableCell className="font-medium">{session.name}</TableCell>
                          <TableCell>{session.linkedTest}</TableCell>
                          <TableCell>{session.date}</TableCell>
                          <TableCell>{session.participants}</TableCell>
                          <TableCell>
                            <Badge variant={
                              session.status === "Live" ? "default" : 
                              session.status === "Scheduled" ? "secondary" : 
                              "outline"
                            }>
                              {session.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {session.antifraud ? (
                              <Badge variant="default" className="gap-1">
                                <Shield className="h-3 w-3" />
                                Active
                              </Badge>
                            ) : (
                              <Badge variant="outline">Off</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover">
                                <DropdownMenuItem onClick={() => navigate(`/tests/recruitment/sessions/${session.id}`)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {session.status === "Live" && (
                                  <DropdownMenuItem onClick={() => handleMonitor(session.id)}>
                                    <Activity className="h-4 w-4 mr-2" />
                                    Live Monitor
                                  </DropdownMenuItem>
                                )}
                                {session.status === "Scheduled" && (
                                  <DropdownMenuItem onClick={() => handleEdit(session.id)}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem>
                                  <Archive className="h-4 w-4 mr-2" />
                                  Archive
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            {/* Archive Tab */}
            <TabsContent value="archive" className="space-y-6">
              <Card className="p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  <strong>Retention Policy:</strong> Full session data is kept for 90 days. After that, only scores and basic information are retained.
                </p>
              </Card>

              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session Name</TableHead>
                      <TableHead>Linked Test</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Participants</TableHead>
                      <TableHead>Avg Score</TableHead>
                      <TableHead>Pass Rate</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {archivedSessions.map((session) => (
                      <TableRow key={session.id}>
                        <TableCell className="font-medium">{session.name}</TableCell>
                        <TableCell>{session.linkedTest}</TableCell>
                        <TableCell>{session.date}</TableCell>
                        <TableCell>{session.participants}</TableCell>
                        <TableCell>{session.avgScore}%</TableCell>
                        <TableCell>{session.passRate}%</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-popover">
                              <DropdownMenuItem onClick={() => navigate(`/tests/archive/${session.id}`)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Results
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleExport(session.name, "pdf")}>
                                <Download className="h-4 w-4 mr-2" />
                                Export PDF
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleExport(session.name, "excel")}>
                                <Download className="h-4 w-4 mr-2" />
                                Export Excel
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleExport(session.name, "csv")}>
                                <Download className="h-4 w-4 mr-2" />
                                Export CSV
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}