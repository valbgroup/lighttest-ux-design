import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Play, RotateCw, BarChart3 } from "lucide-react";

const mockSessions = [
  {
    id: 1,
    testName: "Agile 101",
    organizer: "Feedna Academy",
    accessType: "Private",
    status: "New",
    date: "2025-11-12",
  },
  {
    id: 2,
    testName: "Scrum Basics",
    organizer: "Qantra",
    accessType: "Private",
    status: "In Progress",
    date: "2025-11-10",
  },
  {
    id: 3,
    testName: "Productivity Challenge",
    organizer: "LightX Global",
    accessType: "Public",
    status: "Completed",
    date: "2025-11-05",
  },
  {
    id: 4,
    testName: "Leadership Assessment",
    organizer: "Feedna Academy",
    accessType: "Private",
    status: "Completed",
    date: "2025-11-01",
  },
  {
    id: 5,
    testName: "Communication Skills",
    organizer: "Qantra",
    accessType: "Public",
    status: "New",
    date: "2025-11-14",
  },
];

export default function ParticipantTestSessions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredSessions = mockSessions.filter((session) => {
    const matchesSearch =
      session.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || session.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">New</Badge>;
      case "In Progress":
        return <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20">In Progress</Badge>;
      case "Completed":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">Completed</Badge>;
      default:
        return null;
    }
  };

  const getActionButton = (status: string) => {
    switch (status) {
      case "New":
        return (
          <Button size="sm" className="bg-gradient-to-r from-primary to-purple-600">
            <Play className="h-4 w-4 mr-1" />
            Start
          </Button>
        );
      case "In Progress":
        return (
          <Button size="sm" variant="outline">
            <RotateCw className="h-4 w-4 mr-1" />
            Continue
          </Button>
        );
      case "Completed":
        return (
          <Button size="sm" variant="outline">
            <BarChart3 className="h-4 w-4 mr-1" />
            View Results
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">My Test Sessions</h1>
        <p className="text-muted-foreground mt-2">Manage and track your assigned tests</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>All Sessions</CardTitle>
              <CardDescription>View and manage your test sessions</CardDescription>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="All" className="space-y-4">
            <TabsList>
              <TabsTrigger value="All" onClick={() => setStatusFilter("All")}>
                All ({mockSessions.length})
              </TabsTrigger>
              <TabsTrigger value="New" onClick={() => setStatusFilter("New")}>
                New ({mockSessions.filter((s) => s.status === "New").length})
              </TabsTrigger>
              <TabsTrigger value="In Progress" onClick={() => setStatusFilter("In Progress")}>
                In Progress ({mockSessions.filter((s) => s.status === "In Progress").length})
              </TabsTrigger>
              <TabsTrigger value="Completed" onClick={() => setStatusFilter("Completed")}>
                Completed ({mockSessions.filter((s) => s.status === "Completed").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={statusFilter} className="space-y-4">
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test Name</TableHead>
                      <TableHead>Organizer</TableHead>
                      <TableHead>Access Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSessions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          No sessions found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredSessions.map((session) => (
                        <TableRow key={session.id}>
                          <TableCell className="font-medium">{session.testName}</TableCell>
                          <TableCell>{session.organizer}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{session.accessType}</Badge>
                          </TableCell>
                          <TableCell>{session.date}</TableCell>
                          <TableCell>{getStatusBadge(session.status)}</TableCell>
                          <TableCell className="text-right">{getActionButton(session.status)}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
