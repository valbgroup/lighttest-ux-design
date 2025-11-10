import { useState } from "react";
import { ClassroomsTab } from "./WorkspaceParticipants_Classrooms";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Users, UserPlus, Download, Upload, Search, MoreVertical, FolderPlus, ArrowRightLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const WorkspaceParticipants = () => {
  const { toast } = useToast();
  const [showGroupDialog, setShowGroupDialog] = useState(false);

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
            <div>
              <h1 className="text-3xl font-bold text-foreground">Participants Management</h1>
              <p className="text-muted-foreground mt-1">Manage groups, classrooms, and participants</p>
            </div>

            <Tabs defaultValue="groups" className="space-y-6">
              <TabsList>
                <TabsTrigger value="groups">Participant Groups</TabsTrigger>
                <TabsTrigger value="classrooms">Classrooms</TabsTrigger>
                <TabsTrigger value="participants">Participants</TabsTrigger>
              </TabsList>

              {/* Participant Groups Tab */}
              <TabsContent value="groups" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <div>
                          <CardTitle>Participant Groups</CardTitle>
                          <CardDescription>
                            Each participant can belong to multiple groups or none
                          </CardDescription>
                        </div>
                      </div>
                      <Dialog open={showGroupDialog} onOpenChange={setShowGroupDialog}>
                        <DialogTrigger asChild>
                          <Button className="gap-2">
                            <FolderPlus className="h-4 w-4" />
                            Create Group
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create New Group</DialogTitle>
                            <DialogDescription>
                              Create a new participant group for organizing users
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="groupName">Group Name *</Label>
                              <Input id="groupName" placeholder="e.g., Advanced Learners" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="maxMembers">Max Members</Label>
                              <Input id="maxMembers" type="number" placeholder="e.g., 30" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="groupDescription">Description</Label>
                              <Textarea id="groupDescription" placeholder="Group description..." />
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" onClick={() => setShowGroupDialog(false)}>
                                Cancel
                              </Button>
                              <Button onClick={() => {
                                toast({
                                  title: "Group created",
                                  description: "Participant group has been created successfully.",
                                });
                                setShowGroupDialog(false);
                              }}>
                                Create Group
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search groups..." className="pl-10" />
                      </div>

                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Group Name</TableHead>
                            <TableHead>Max Members</TableHead>
                            <TableHead>Members Count</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Engineering Team</TableCell>
                            <TableCell>50</TableCell>
                            <TableCell>
                              <Badge variant="secondary">28 members</Badge>
                            </TableCell>
                            <TableCell>Software engineering participants</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Edit Group</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    Delete Group
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Design Team</TableCell>
                            <TableCell>30</TableCell>
                            <TableCell>
                              <Badge variant="secondary">15 members</Badge>
                            </TableCell>
                            <TableCell>UI/UX design participants</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Edit Group</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    Delete Group
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Marketing Team</TableCell>
                            <TableCell>40</TableCell>
                            <TableCell>
                              <Badge variant="secondary">22 members</Badge>
                            </TableCell>
                            <TableCell>Marketing and sales participants</TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Edit Group</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    Delete Group
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Classrooms Tab */}
              <TabsContent value="classrooms" className="space-y-4">
                <ClassroomsTab />
              </TabsContent>

              {/* Participants Tab */}
              <TabsContent value="participants" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Participants Management</CardTitle>
                        <CardDescription>
                          Manage participants — can belong to multiple groups and one classroom
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleBulkImport}>
                          <Upload className="h-4 w-4 mr-2" />
                          Import CSV
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleExport}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                        <Button size="sm">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Add Participant
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search participants by name, email, or group..." className="pl-10" />
                      </div>

                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Groups</TableHead>
                            <TableHead>Classroom</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">John Doe</TableCell>
                            <TableCell>john.doe@example.com</TableCell>
                            <TableCell>
                              <div className="flex gap-1 flex-wrap">
                                <Badge variant="secondary">Engineering</Badge>
                                <Badge variant="outline">Advanced</Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge>Class A - 2024</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="default">Active</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Edit Participant</DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                                    Transfer Classroom
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>View Test History</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    Remove Participant
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Jane Smith</TableCell>
                            <TableCell>jane.smith@example.com</TableCell>
                            <TableCell>
                              <Badge variant="secondary">Design</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge>Class B - 2024</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="default">Active</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Edit Participant</DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                                    Transfer Classroom
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>View Test History</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">
                                    Remove Participant
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell className="font-medium">Mike Johnson</TableCell>
                            <TableCell>mike.johnson@example.com</TableCell>
                            <TableCell>
                              <div className="flex gap-1 flex-wrap">
                                <Badge variant="secondary">Marketing</Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">No Classroom</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary">Inactive</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Edit Participant</DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                                    Assign to Classroom
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>View Test History</DropdownMenuItem>
                                  <DropdownMenuItem>Activate</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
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

export default WorkspaceParticipants;
