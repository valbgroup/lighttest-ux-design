import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, Eye, FileText, Users, Globe, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const StandardParticipantManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data for Registered Participants
  const registeredParticipants = [
    { id: 1, name: "Alice Martin", email: "alice.martin@email.com", session: "Math Fundamentals", status: "Completed", score: 85, timeSpent: 45 },
    { id: 2, name: "Bob Durand", email: "bob.durand@email.com", session: "Physics Level 2", status: "In Progress", score: null, timeSpent: 15 },
    { id: 3, name: "Claire Petit", email: "claire.petit@email.com", session: "Math Fundamentals", status: "Completed", score: 92, timeSpent: 38 },
    { id: 4, name: "David Bernard", email: "david.bernard@email.com", session: "Chemistry Basics", status: "Abandoned", score: 45, timeSpent: 12 },
  ];

  // Mock data for Invited Participants (Public sessions)
  const invitedParticipants = [
    { id: "G001", name: "Mohamed Ali", gender: "M", age: 24, wilaya: "Alger", commune: "Bab El Oued", session: "Public Test 1", score: 78, timeSpent: 42, status: "Completed" },
    { id: "G002", name: "Fatima Zahra", gender: "F", age: 22, wilaya: "Oran", commune: "Es Senia", session: "Public Test 1", score: 88, timeSpent: 35, status: "Completed" },
    { id: "G003", name: "Ahmed Karim", gender: "M", age: 28, wilaya: "Constantine", commune: "Didouche Mourad", session: "Public Test 2", score: 65, timeSpent: 50, status: "Completed" },
    { id: "G004", name: "Samira Benali", gender: "F", age: 26, wilaya: "Alger", commune: "Bir Mourad Rais", session: "Public Test 1", score: null, timeSpent: 8, status: "Abandoned" },
  ];

  // Demographics data for charts
  const genderData = [
    { name: "Male", value: 2 },
    { name: "Female", value: 2 },
  ];

  const ageGroupData = [
    { name: "18-22", count: 1 },
    { name: "23-27", count: 2 },
    { name: "28+", count: 1 },
  ];

  const wilayaData = [
    { name: "Alger", count: 2 },
    { name: "Oran", count: 1 },
    { name: "Constantine", count: 1 },
  ];

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--muted))'];

  const handleExport = (format: string) => {
    toast.success(`Exporting data as ${format.toUpperCase()}...`);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      "Completed": "default",
      "In Progress": "secondary",
      "Abandoned": "destructive"
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Standard Tests</span>
              <span>/</span>
              <span className="text-foreground font-medium">Participant Management</span>
            </div>

            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Participant Management</h1>
              <p className="text-muted-foreground mt-2">
                Track and analyze participants from both private and public sessions
              </p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="registered" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
                <TabsTrigger value="registered" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Registered
                </TabsTrigger>
                <TabsTrigger value="invited" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Invited
                </TabsTrigger>
                <TabsTrigger value="analytics" className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Insights
                </TabsTrigger>
              </TabsList>

              {/* Tab 1: Registered Participants */}
              <TabsContent value="registered" className="space-y-6">
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Total Registered</CardDescription>
                      <CardTitle className="text-3xl">4</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Completed</CardDescription>
                      <CardTitle className="text-3xl text-green-600">2</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Average Score</CardDescription>
                      <CardTitle className="text-3xl">74%</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Avg Time</CardDescription>
                      <CardTitle className="text-3xl">28 min</CardTitle>
                    </CardHeader>
                  </Card>
                </div>

                {/* Filters and Search */}
                <Card>
                  <CardHeader>
                    <CardTitle>Registered Participants</CardTitle>
                    <CardDescription>Users from private sessions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search by name or email..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-full sm:w-[200px]">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="abandoned">Abandoned</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" onClick={() => handleExport("csv")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>

                    {/* Table */}
                    <div className="border rounded-lg">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Session</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Time (min)</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {registeredParticipants.map((participant) => (
                            <TableRow key={participant.id}>
                              <TableCell className="font-medium">{participant.name}</TableCell>
                              <TableCell>{participant.email}</TableCell>
                              <TableCell>{participant.session}</TableCell>
                              <TableCell>{getStatusBadge(participant.status)}</TableCell>
                              <TableCell>{participant.score ? `${participant.score}%` : "—"}</TableCell>
                              <TableCell>{participant.timeSpent}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                  <Button size="sm" variant="ghost" onClick={() => toast.info("View profile")}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="ghost" onClick={() => handleExport("pdf")}>
                                    <FileText className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tab 2: Invited Participants */}
              <TabsContent value="invited" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Table */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Invited Participants</CardTitle>
                      <CardDescription>Guests from public sessions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <Input placeholder="Search guests..." className="max-w-sm" />
                        <Button variant="outline" onClick={() => handleExport("csv")}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                      <div className="border rounded-lg">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>ID</TableHead>
                              <TableHead>Name</TableHead>
                              <TableHead>Gender</TableHead>
                              <TableHead>Age</TableHead>
                              <TableHead>Wilaya</TableHead>
                              <TableHead>Session</TableHead>
                              <TableHead>Score</TableHead>
                              <TableHead>Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {invitedParticipants.map((participant) => (
                              <TableRow key={participant.id}>
                                <TableCell className="font-mono text-sm">{participant.id}</TableCell>
                                <TableCell className="font-medium">{participant.name}</TableCell>
                                <TableCell>{participant.gender}</TableCell>
                                <TableCell>{participant.age}</TableCell>
                                <TableCell>{participant.wilaya}</TableCell>
                                <TableCell>{participant.session}</TableCell>
                                <TableCell>{participant.score ? `${participant.score}%` : "—"}</TableCell>
                                <TableCell>{getStatusBadge(participant.status)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Demographics Sidebar */}
                  <div className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Gender Distribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={genderData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                              outerRadius={60}
                              fill="hsl(var(--primary))"
                              dataKey="value"
                            >
                              {genderData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Age Groups</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart data={ageGroupData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" fill="hsl(var(--primary))" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">By Wilaya</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart data={wilayaData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="count" fill="hsl(var(--secondary))" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Tab 3: Insights & Analytics */}
              <TabsContent value="analytics" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Total Participants</CardDescription>
                      <CardTitle className="text-3xl">8</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Completion Rate</CardDescription>
                      <CardTitle className="text-3xl text-green-600">75%</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Avg Score (All)</CardDescription>
                      <CardTitle className="text-3xl">77%</CardTitle>
                    </CardHeader>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardDescription>Top Session</CardDescription>
                      <CardTitle className="text-lg">Public Test 1</CardTitle>
                    </CardHeader>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                    <CardDescription>Combined data from registered and invited participants</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-end mb-4">
                      <Button variant="outline" onClick={() => handleExport("pdf")}>
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </Button>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={[
                        { name: "Registered", completed: 2, abandoned: 2 },
                        { name: "Invited", completed: 3, abandoned: 1 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="completed" fill="hsl(var(--primary))" name="Completed" />
                        <Bar dataKey="abandoned" fill="hsl(var(--destructive))" name="Abandoned" />
                      </BarChart>
                    </ResponsiveContainer>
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

export default StandardParticipantManagement;
