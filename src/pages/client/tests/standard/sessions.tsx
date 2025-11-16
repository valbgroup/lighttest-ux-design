import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getSessions, getArchivedSessions, type Session } from "@/services/api/sessionService";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, MoreVertical, Eye, Edit, Activity, Archive, Trash2, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

export default function StandardSessionManagement() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sessions, setSessions] = useState<Session[]>([]);
  const [archivedSessions, setArchivedSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      setLoading(true);
      const [activeSessions, archived] = await Promise.all([
        getSessions("standard"),
        getArchivedSessions()
      ]);
      setSessions(activeSessions);
      setArchivedSessions(archived);
      setLoading(false);
    };
    fetchSessions();
  }, []);

  const handleCreateSession = () => {
    navigate("/client/tests/session-builder?type=standard");
  };

  const handleMonitor = (id: number) => {
    navigate(`/client/tests/monitoring?type=standard&id=${id}`);
  };

  const handleEdit = (id: number) => {
    navigate(`/client/tests/session-builder?type=standard&id=${id}`);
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
    <main className="flex-1 p-6 overflow-auto">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/client/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/client/tests/standard">Standard Tests</BreadcrumbLink>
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
              <h1 className="text-3xl font-bold text-foreground">Session Management</h1>
              <p className="text-muted-foreground mt-1">Create, monitor, and archive test sessions</p>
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
              <Card className="p-6">
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : filteredSessions.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No sessions found
                  </div>
                ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session Name</TableHead>
                      <TableHead>Linked Test</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Participants</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSessions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No sessions found. Create your first session to get started.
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
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover">
                                <DropdownMenuItem onClick={() => navigate(`/tests/standard/sessions/${session.id}`)}>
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
                )}
            </Card>
            </TabsContent>

            {/* Archive Tab */}
            <TabsContent value="archive" className="space-y-6">
              <Card className="p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  <strong>Retention Policy:</strong> Full session data is kept for 90 days. After that, only scores and basic information are retained.
                </p>
              </Card>

              <Card className="p-6">
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(2)].map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full" />
                    ))}
                  </div>
                ) : archivedSessions.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No archived sessions found
                  </div>
                ) : (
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
                )}
            </Card>
            </TabsContent>
          </Tabs>
    </main>
  );
}