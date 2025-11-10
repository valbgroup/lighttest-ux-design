import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Download, Filter, History as HistoryIcon } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useToast } from "@/hooks/use-toast";

interface LogEntry {
  id: number;
  userName: string;
  action: string;
  target: string;
  dateTime: string;
  ipAddress: string;
  status: "Success" | "Failed" | "Warning";
}

const WorkspaceLog = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const logEntries: LogEntry[] = [
    {
      id: 1,
      userName: "John Doe",
      action: "Login",
      target: "System",
      dateTime: "2024-01-15 09:30:45",
      ipAddress: "192.168.1.100",
      status: "Success"
    },
    {
      id: 2,
      userName: "Jane Smith",
      action: "Created Test",
      target: "JavaScript Fundamentals",
      dateTime: "2024-01-15 10:15:22",
      ipAddress: "192.168.1.105",
      status: "Success"
    },
    {
      id: 3,
      userName: "Mike Johnson",
      action: "Updated Session",
      target: "Q4 Assessment",
      dateTime: "2024-01-15 11:45:30",
      ipAddress: "192.168.1.110",
      status: "Success"
    },
    {
      id: 4,
      userName: "Alice Brown",
      action: "Failed Login",
      target: "System",
      dateTime: "2024-01-15 12:05:15",
      ipAddress: "192.168.1.120",
      status: "Failed"
    },
    {
      id: 5,
      userName: "John Doe",
      action: "Deleted Participant",
      target: "Bob Wilson",
      dateTime: "2024-01-15 13:20:00",
      ipAddress: "192.168.1.100",
      status: "Warning"
    },
    {
      id: 6,
      userName: "Jane Smith",
      action: "Published Test",
      target: "React Advanced",
      dateTime: "2024-01-15 14:30:12",
      ipAddress: "192.168.1.105",
      status: "Success"
    },
    {
      id: 7,
      userName: "Mike Johnson",
      action: "Archived Session",
      target: "Q3 Final Exam",
      dateTime: "2024-01-15 15:10:45",
      ipAddress: "192.168.1.110",
      status: "Success"
    },
  ];

  const filteredLogs = logEntries.filter(log => {
    const matchesSearch = 
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery);
    
    const matchesAction = actionFilter === "all" || log.action.toLowerCase().includes(actionFilter.toLowerCase());
    const matchesStatus = statusFilter === "all" || log.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesAction && matchesStatus;
  });

  const handleExport = () => {
    toast({
      title: "Export successful",
      description: "Activity log has been exported to CSV.",
    });
  };

  const getStatusBadge = (status: LogEntry["status"]) => {
    switch (status) {
      case "Success":
        return <Badge variant="default">{status}</Badge>;
      case "Failed":
        return <Badge variant="destructive">{status}</Badge>;
      case "Warning":
        return <Badge variant="secondary">{status}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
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
                  <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/workspace/log">Workspace</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Log</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Page Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Activity Log</h1>
                <p className="text-muted-foreground mt-1">Track workspace activity and access history</p>
              </div>
              
              <Button onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export Log
              </Button>
            </div>

            {/* Activity Log */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <HistoryIcon className="h-5 w-5 text-primary" />
                  <CardTitle>Workspace Activity</CardTitle>
                </div>
                <CardDescription>Complete history of actions performed in the workspace</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Filters */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="search" className="sr-only">Search</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search"
                        placeholder="Search by user, action, target, or IP..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="actionFilter" className="sr-only">Filter by Action</Label>
                    <Select value={actionFilter} onValueChange={setActionFilter}>
                      <SelectTrigger id="actionFilter">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Action" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Actions</SelectItem>
                        <SelectItem value="login">Login</SelectItem>
                        <SelectItem value="created">Created</SelectItem>
                        <SelectItem value="updated">Updated</SelectItem>
                        <SelectItem value="deleted">Deleted</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="statusFilter" className="sr-only">Filter by Status</Label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger id="statusFilter">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="success">Success</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                        <SelectItem value="warning">Warning</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Log Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User Name</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Date / Time</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLogs.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                            No log entries found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredLogs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="font-medium">{log.userName}</TableCell>
                            <TableCell>{log.action}</TableCell>
                            <TableCell className="text-muted-foreground">{log.target}</TableCell>
                            <TableCell className="text-muted-foreground">{log.dateTime}</TableCell>
                            <TableCell className="font-mono text-sm text-muted-foreground">
                              {log.ipAddress}
                            </TableCell>
                            <TableCell>{getStatusBadge(log.status)}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between pt-2 text-sm text-muted-foreground">
                  <span>Showing {filteredLogs.length} of {logEntries.length} entries</span>
                  <span>Last updated: {new Date().toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkspaceLog;
