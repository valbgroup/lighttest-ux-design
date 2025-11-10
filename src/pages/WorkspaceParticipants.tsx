import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Search, MoreVertical, Edit, Trash2, Upload, Download, Users as UsersIcon } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useToast } from "@/hooks/use-toast";

const WorkspaceParticipants = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isGroupDialogOpen, setIsGroupDialogOpen] = useState(false);
  const [isParticipantDialogOpen, setIsParticipantDialogOpen] = useState(false);

  const groups = [
    { id: 1, name: "Engineering Team", maxMembers: 50, currentMembers: 42, description: "Software development team" },
    { id: 2, name: "Sales Department", maxMembers: 30, currentMembers: 28, description: "Sales and business development" },
    { id: 3, name: "HR Team", maxMembers: 20, currentMembers: 15, description: "Human resources department" },
  ];

  const participants = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", group: "Engineering Team", status: "Active" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", group: "Sales Department", status: "Active" },
    { id: 3, name: "Carol White", email: "carol@example.com", group: "Engineering Team", status: "Inactive" },
    { id: 4, name: "David Brown", email: "david@example.com", group: "HR Team", status: "Active" },
  ];

  const filteredGroups = groups.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredParticipants = participants.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.group.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateGroup = () => {
    toast({
      title: "Group created",
      description: "New participant group has been created successfully.",
    });
    setIsGroupDialogOpen(false);
  };

  const handleAddParticipant = () => {
    toast({
      title: "Participant added",
      description: "New participant has been added successfully.",
    });
    setIsParticipantDialogOpen(false);
  };

  const handleBulkImport = () => {
    toast({
      title: "Import started",
      description: "Bulk participant import is being processed.",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export successful",
      description: "Participant data has been exported to CSV.",
    });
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
                  <BreadcrumbLink href="/workspace/participants">Workspace</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Participants</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Page Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Participants Management</h1>
                <p className="text-muted-foreground mt-1">Manage groups and participants for test sessions</p>
              </div>
            </div>

            <Tabs defaultValue="participants" className="w-full">
              <TabsList>
                <TabsTrigger value="participants">Participants</TabsTrigger>
                <TabsTrigger value="groups">Groups</TabsTrigger>
              </TabsList>

              {/* Participants Tab */}
              <TabsContent value="participants" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>All Participants</CardTitle>
                        <CardDescription>Manage participants who can take tests</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleBulkImport}>
                          <Upload className="mr-2 h-4 w-4" />
                          Import CSV
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleExport}>
                          <Download className="mr-2 h-4 w-4" />
                          Export
                        </Button>
                        <Dialog open={isParticipantDialogOpen} onOpenChange={setIsParticipantDialogOpen}>
                          <DialogTrigger asChild>
                            <Button size="sm">
                              <Plus className="mr-2 h-4 w-4" />
                              Add Participant
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Add Participant</DialogTitle>
                              <DialogDescription>Add a new participant to the workspace</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="participantName">Name *</Label>
                                <Input id="participantName" placeholder="e.g., John Doe" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="participantEmail">Email *</Label>
                                <Input id="participantEmail" type="email" placeholder="john.doe@example.com" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="participantGroup">Group *</Label>
                                <Select>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a group" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="engineering">Engineering Team</SelectItem>
                                    <SelectItem value="sales">Sales Department</SelectItem>
                                    <SelectItem value="hr">HR Team</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="participantStatus">Status</Label>
                                <Select defaultValue="active">
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="inactive">Inactive</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsParticipantDialogOpen(false)}>Cancel</Button>
                              <Button onClick={handleAddParticipant}>Add Participant</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search participants..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Group</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredParticipants.map((participant) => (
                          <TableRow key={participant.id}>
                            <TableCell className="font-medium">{participant.name}</TableCell>
                            <TableCell className="text-muted-foreground">{participant.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{participant.group}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={participant.status === "Active" ? "default" : "secondary"}>
                                {participant.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Groups Tab */}
              <TabsContent value="groups" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Participant Groups</CardTitle>
                        <CardDescription>Organize participants into groups for easier management</CardDescription>
                      </div>
                      <Dialog open={isGroupDialogOpen} onOpenChange={setIsGroupDialogOpen}>
                        <DialogTrigger asChild>
                          <Button size="sm">
                            <Plus className="mr-2 h-4 w-4" />
                            Create Group
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create Group</DialogTitle>
                            <DialogDescription>Create a new participant group</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label htmlFor="groupName">Group Name *</Label>
                              <Input id="groupName" placeholder="e.g., Engineering Team" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="maxMembers">Max Members *</Label>
                              <Input id="maxMembers" type="number" placeholder="50" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="groupDescription">Description</Label>
                              <Input id="groupDescription" placeholder="Brief description of the group" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsGroupDialogOpen(false)}>Cancel</Button>
                            <Button onClick={handleCreateGroup}>Create Group</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search groups..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Group Name</TableHead>
                          <TableHead>Members</TableHead>
                          <TableHead>Max Members</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredGroups.map((group) => (
                          <TableRow key={group.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                <UsersIcon className="h-4 w-4 text-muted-foreground" />
                                {group.name}
                              </div>
                            </TableCell>
                            <TableCell>{group.currentMembers}</TableCell>
                            <TableCell>{group.maxMembers}</TableCell>
                            <TableCell className="text-muted-foreground">{group.description}</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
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

export default WorkspaceParticipants;
