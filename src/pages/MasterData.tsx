import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit, Trash2, Download, Upload, Database } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const MasterData = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const domains = [
    { id: 1, name: "Computer Science", subDomains: 12, questions: 145, status: "Active" },
    { id: 2, name: "Mathematics", subDomains: 8, questions: 89, status: "Active" },
    { id: 3, name: "Business", subDomains: 6, questions: 67, status: "Active" },
  ];

  const skills = [
    { id: 1, category: "Hard Skills", type: "Technical", name: "Java Programming", questions: 45 },
    { id: 2, category: "Soft Skills", type: "Communication", name: "Leadership", questions: 23 },
    { id: 3, category: "Strategic", type: "Management", name: "Project Management", questions: 34 },
  ];

  const handleSave = () => {
    toast({
      title: "Saved successfully",
      description: "Your changes have been saved.",
    });
    setIsDialogOpen(false);
  };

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
                <h1 className="text-3xl font-bold text-foreground">Master Data</h1>
                <p className="text-muted-foreground mt-1">Manage domains, skills, branches, and system references</p>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="mr-2 h-4 w-4" />
                  Import
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Domains</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">26</div>
                  <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Skills Defined</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">147</div>
                  <p className="text-xs text-muted-foreground mt-1">Professional approach</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Branches</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground mt-1">Academic sectors</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Languages</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground mt-1">EN, FR, AR supported</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="domains" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="domains">Domains</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="branches">Branches</TabsTrigger>
                <TabsTrigger value="difficulty">Difficulty</TabsTrigger>
                <TabsTrigger value="languages">Languages</TabsTrigger>
              </TabsList>

              {/* Domains Tab */}
              <TabsContent value="domains" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Domain Management</CardTitle>
                        <CardDescription>Organize knowledge domains and sub-domains</CardDescription>
                      </div>
                      
                      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Domain
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create New Domain</DialogTitle>
                            <DialogDescription>Add a new knowledge domain to your organization</DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="name">Domain Name</Label>
                              <Input id="name" placeholder="e.g., Computer Science" />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="description">Description</Label>
                              <Input id="description" placeholder="Brief description" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                            <Button onClick={handleSave}>Create Domain</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mb-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search domains..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Domain Name</TableHead>
                          <TableHead>Sub-Domains</TableHead>
                          <TableHead>Questions</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {domains.map((domain) => (
                          <TableRow key={domain.id}>
                            <TableCell className="font-medium">{domain.name}</TableCell>
                            <TableCell>{domain.subDomains}</TableCell>
                            <TableCell>{domain.questions}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{domain.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Skills Tab */}
              <TabsContent value="skills" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Skills Management</CardTitle>
                        <CardDescription>Define professional competencies and skill types</CardDescription>
                      </div>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Skill
                      </Button>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Category</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Skill Name</TableHead>
                          <TableHead>Questions</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {skills.map((skill) => (
                          <TableRow key={skill.id}>
                            <TableCell>
                              <Badge>{skill.category}</Badge>
                            </TableCell>
                            <TableCell>{skill.type}</TableCell>
                            <TableCell className="font-medium">{skill.name}</TableCell>
                            <TableCell>{skill.questions}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Branches Tab */}
              <TabsContent value="branches" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Academic Branches</CardTitle>
                    <CardDescription>Manage academic sectors for education approach</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Database className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">No branches defined yet</h3>
                      <p className="text-muted-foreground mb-4">Create your first academic branch to get started</p>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Branch
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Difficulty Tab */}
              <TabsContent value="difficulty" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Difficulty Levels</CardTitle>
                    <CardDescription>System-defined difficulty classifications (Read-only)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {["Easy", "Medium", "Hard", "Expert"].map((level, index) => (
                        <div key={level} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${
                              index === 0 ? "bg-green-500" :
                              index === 1 ? "bg-yellow-500" :
                              index === 2 ? "bg-orange-500" : "bg-red-500"
                            }`} />
                            <span className="font-medium">{level}</span>
                          </div>
                          <Badge variant="outline">System</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Languages Tab */}
              <TabsContent value="languages" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Supported Languages</CardTitle>
                    <CardDescription>Multi-language support configuration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { code: "EN", name: "English", direction: "LTR" },
                        { code: "FR", name: "Français", direction: "LTR" },
                        { code: "AR", name: "العربية", direction: "RTL" },
                      ].map((lang) => (
                        <div key={lang.code} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <span className="font-medium">{lang.name}</span>
                            <span className="text-muted-foreground ml-2">({lang.code})</span>
                          </div>
                          <Badge variant="secondary">{lang.direction}</Badge>
                        </div>
                      ))}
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

export default MasterData;
