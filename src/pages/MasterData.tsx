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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Plus, Search, Edit, Trash2, Download, Upload, Database, ChevronDown, ChevronRight, Folder, FolderOpen, FileText, Award, Target, Layers } from "lucide-react";
import { toast } from "@/hooks/use-toast";

type Domain = {
  id: string;
  code: string;
  title: string;
  description: string;
  subDomains: SubDomain[];
  expanded?: boolean;
};

type SubDomain = {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
  expanded?: boolean;
};

type Topic = {
  id: string;
  title: string;
  description: string;
};

type SkillCategory = "Hard Skills" | "Soft Skills" | "Strategy Skills";

type SkillType = {
  id: string;
  category: SkillCategory;
  typeName: string;
  description: string;
  skills: Skill[];
  expanded?: boolean;
};

type Skill = {
  id: string;
  name: string;
  description: string;
};

type Branch = {
  id: string;
  title: string;
  description: string;
  createdDate: string;
};

const MasterData = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("domains");
  
  // Dialog states
  const [domainDialog, setDomainDialog] = useState(false);
  const [subDomainDialog, setSubDomainDialog] = useState(false);
  const [topicDialog, setTopicDialog] = useState(false);
  const [skillTypeDialog, setSkillTypeDialog] = useState(false);
  const [skillDialog, setSkillDialog] = useState(false);
  const [branchDialog, setBranchDialog] = useState(false);
  
  // Selected items for nested operations
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedSubDomain, setSelectedSubDomain] = useState<string | null>(null);
  const [selectedSkillType, setSelectedSkillType] = useState<string | null>(null);
  
  // Form states
  const [domainForm, setDomainForm] = useState({ code: "", title: "", description: "" });
  const [subDomainForm, setSubDomainForm] = useState({ title: "", description: "" });
  const [topicForm, setTopicForm] = useState({ title: "", description: "" });
  const [skillTypeForm, setSkillTypeForm] = useState({ category: "Hard Skills" as SkillCategory, typeName: "", description: "" });
  const [skillForm, setSkillForm] = useState({ name: "", description: "" });
  const [branchForm, setBranchForm] = useState({ title: "", description: "" });
  
  // Skills category expansion
  const [expandedCategories, setExpandedCategories] = useState<Set<SkillCategory>>(new Set());
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Mock Data
  const [domains, setDomains] = useState<Domain[]>([
    {
      id: "1",
      code: "CS",
      title: "Computer Science",
      description: "Computing and software development",
      expanded: false,
      subDomains: [
        {
          id: "1-1",
          title: "Programming",
          description: "Software development and coding",
          expanded: false,
          topics: [
            { id: "1-1-1", title: "Object-Oriented Programming", description: "OOP principles and patterns" },
            { id: "1-1-2", title: "Functional Programming", description: "FP concepts and practices" },
          ]
        },
        {
          id: "1-2",
          title: "Data Structures",
          description: "Organizing and storing data",
          expanded: false,
          topics: [
            { id: "1-2-1", title: "Arrays & Lists", description: "Linear data structures" },
          ]
        }
      ]
    },
    {
      id: "2",
      code: "MATH",
      title: "Mathematics",
      description: "Mathematical sciences and applications",
      expanded: false,
      subDomains: [
        {
          id: "2-1",
          title: "Algebra",
          description: "Abstract algebra and linear algebra",
          expanded: false,
          topics: [
            { id: "2-1-1", title: "Linear Equations", description: "Solving linear systems" },
          ]
        }
      ]
    }
  ]);

  const [skillTypes, setSkillTypes] = useState<SkillType[]>([
    {
      id: "1",
      category: "Hard Skills",
      typeName: "Programming Languages",
      description: "Technical programming skills",
      expanded: false,
      skills: [
        { id: "1-1", name: "Java", description: "Enterprise Java development" },
        { id: "1-2", name: "Python", description: "General-purpose programming" },
      ]
    },
    {
      id: "2",
      category: "Soft Skills",
      typeName: "Communication",
      description: "Interpersonal communication skills",
      expanded: false,
      skills: [
        { id: "2-1", name: "Leadership", description: "Team leadership abilities" },
      ]
    },
    {
      id: "3",
      category: "Strategy Skills",
      typeName: "Management",
      description: "Strategic management competencies",
      expanded: false,
      skills: [
        { id: "3-1", name: "Project Management", description: "Planning and execution" },
      ]
    }
  ]);

  const [branches, setBranches] = useState<Branch[]>([
    { id: "1", title: "Engineering", description: "Engineering and technical sciences", createdDate: "2024-01-15" },
    { id: "2", title: "Business Administration", description: "Business and management", createdDate: "2024-01-20" },
  ]);

  // Toggle functions
  const toggleDomain = (domainId: string) => {
    setDomains(domains.map(d => d.id === domainId ? { ...d, expanded: !d.expanded } : d));
  };

  const toggleSubDomain = (domainId: string, subDomainId: string) => {
    setDomains(domains.map(d => {
      if (d.id === domainId) {
        return {
          ...d,
          subDomains: d.subDomains.map(sd => 
            sd.id === subDomainId ? { ...sd, expanded: !sd.expanded } : sd
          )
        };
      }
      return d;
    }));
  };

  const toggleSkillType = (skillTypeId: string) => {
    setSkillTypes(skillTypes.map(st => st.id === skillTypeId ? { ...st, expanded: !st.expanded } : st));
  };

  // CRUD handlers
  const handleAddDomain = () => {
    const newDomain: Domain = {
      id: Date.now().toString(),
      ...domainForm,
      subDomains: [],
      expanded: false
    };
    setDomains([...domains, newDomain]);
    setDomainForm({ code: "", title: "", description: "" });
    setDomainDialog(false);
    toast({ title: "Domain created", description: "New domain added successfully" });
  };

  const handleAddSubDomain = () => {
    if (!selectedDomain) return;
    setDomains(domains.map(d => {
      if (d.id === selectedDomain) {
        return {
          ...d,
          subDomains: [...d.subDomains, {
            id: `${d.id}-${Date.now()}`,
            ...subDomainForm,
            topics: [],
            expanded: false
          }]
        };
      }
      return d;
    }));
    setSubDomainForm({ title: "", description: "" });
    setSubDomainDialog(false);
    setSelectedDomain(null);
    toast({ title: "Sub-domain created", description: "New sub-domain added successfully" });
  };

  const handleAddTopic = () => {
    if (!selectedDomain || !selectedSubDomain) return;
    setDomains(domains.map(d => {
      if (d.id === selectedDomain) {
        return {
          ...d,
          subDomains: d.subDomains.map(sd => {
            if (sd.id === selectedSubDomain) {
              return {
                ...sd,
                topics: [...sd.topics, {
                  id: `${sd.id}-${Date.now()}`,
                  ...topicForm
                }]
              };
            }
            return sd;
          })
        };
      }
      return d;
    }));
    setTopicForm({ title: "", description: "" });
    setTopicDialog(false);
    setSelectedDomain(null);
    setSelectedSubDomain(null);
    toast({ title: "Topic created", description: "New topic added successfully" });
  };

  const handleAddSkillType = () => {
    const newSkillType: SkillType = {
      id: Date.now().toString(),
      ...skillTypeForm,
      skills: [],
      expanded: false
    };
    setSkillTypes([...skillTypes, newSkillType]);
    setSkillTypeForm({ category: "Hard Skills", typeName: "", description: "" });
    setSkillTypeDialog(false);
    toast({ title: "Skill Type created", description: "New skill type added successfully" });
  };

  const handleAddSkill = () => {
    if (!selectedSkillType) return;
    setSkillTypes(skillTypes.map(st => {
      if (st.id === selectedSkillType) {
        return {
          ...st,
          skills: [...st.skills, {
            id: `${st.id}-${Date.now()}`,
            ...skillForm
          }]
        };
      }
      return st;
    }));
    setSkillForm({ name: "", description: "" });
    setSkillDialog(false);
    setSelectedSkillType(null);
    toast({ title: "Skill created", description: "New skill added successfully" });
  };

  const toggleCategory = (category: SkillCategory) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const getCategoryColor = (category: SkillCategory): string => {
    switch(category) {
      case 'Hard Skills': return 'bg-blue-500/10 text-blue-700 border-blue-300';
      case 'Soft Skills': return 'bg-green-500/10 text-green-700 border-green-300';
      case 'Strategy Skills': return 'bg-orange-500/10 text-orange-700 border-orange-300';
      default: return 'bg-gray-500/10 text-gray-700 border-gray-300';
    }
  };

  const getCategoryIcon = (category: SkillCategory) => {
    switch(category) {
      case 'Hard Skills': return <Database className="h-5 w-5" />;
      case 'Soft Skills': return <Award className="h-5 w-5" />;
      case 'Strategy Skills': return <Target className="h-5 w-5" />;
      default: return <Layers className="h-5 w-5" />;
    }
  };

  const handleAddBranch = () => {
    const newBranch: Branch = {
      id: Date.now().toString(),
      ...branchForm,
      createdDate: new Date().toISOString().split('T')[0]
    };
    setBranches([...branches, newBranch]);
    setBranchForm({ title: "", description: "" });
    setBranchDialog(false);
    toast({ title: "Branch created", description: "New branch added successfully" });
  };

  const handleDelete = (type: string, id: string) => {
    if (type === "domain") {
      setDomains(domains.filter(d => d.id !== id));
    } else if (type === "branch") {
      setBranches(branches.filter(b => b.id !== id));
    } else if (type === "skillType") {
      setSkillTypes(skillTypes.filter(st => st.id !== id));
    }
    toast({ title: "Deleted", description: `${type} removed successfully` });
  };

  const getFilteredSkillTypes = () => {
    if (categoryFilter === "all") return skillTypes;
    return skillTypes.filter(type => type.category === categoryFilter);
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
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="domains">Domains</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="branches">Branches</TabsTrigger>
                <TabsTrigger value="difficulty">Difficulty</TabsTrigger>
                <TabsTrigger value="languages">Languages</TabsTrigger>
              </TabsList>

              {/* Domains Tab - Hierarchical */}
              <TabsContent value="domains" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <Breadcrumb>
                          <BreadcrumbList>
                            <BreadcrumbItem>
                              <BreadcrumbLink href="/master-data">Master Data</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              <BreadcrumbPage>Domains</BreadcrumbPage>
                            </BreadcrumbItem>
                          </BreadcrumbList>
                        </Breadcrumb>
                        <CardTitle className="mt-2">Domain Hierarchy</CardTitle>
                        <CardDescription>Manage domains, sub-domains, and topics</CardDescription>
                      </div>
                      
                      <Dialog open={domainDialog} onOpenChange={setDomainDialog}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Domain
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create New Domain</DialogTitle>
                            <DialogDescription>Add a new knowledge domain</DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="domain-code">Domain Code</Label>
                              <Input 
                                id="domain-code" 
                                placeholder="e.g., CS" 
                                value={domainForm.code}
                                onChange={(e) => setDomainForm({...domainForm, code: e.target.value})}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="domain-title">Domain Title</Label>
                              <Input 
                                id="domain-title" 
                                placeholder="e.g., Computer Science" 
                                value={domainForm.title}
                                onChange={(e) => setDomainForm({...domainForm, title: e.target.value})}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="domain-desc">Description</Label>
                              <Textarea 
                                id="domain-desc" 
                                placeholder="Brief description" 
                                value={domainForm.description}
                                onChange={(e) => setDomainForm({...domainForm, description: e.target.value})}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setDomainDialog(false)}>Cancel</Button>
                            <Button onClick={handleAddDomain}>Create Domain</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mb-4 flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search domains..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {domains.length === 0 ? (
                      <div className="text-center py-12">
                        <Folder className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">No domains yet</h3>
                        <p className="text-muted-foreground mb-4">Create your first domain to get started</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {domains.map((domain) => (
                          <div key={domain.id} className="border rounded-lg">
                            {/* Domain Level */}
                            <div className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                              <div className="flex items-center gap-3 flex-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleDomain(domain.id)}
                                  className="p-0 h-6 w-6"
                                >
                                  {domain.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </Button>
                                {domain.expanded ? <FolderOpen className="h-5 w-5 text-primary" /> : <Folder className="h-5 w-5 text-muted-foreground" />}
                                <div>
                                  <div className="font-medium">{domain.title}</div>
                                  <div className="text-sm text-muted-foreground">{domain.code} • {domain.subDomains.length} sub-domains</div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    setSelectedDomain(domain.id);
                                    setSubDomainDialog(true);
                                  }}
                                >
                                  <Plus className="mr-2 h-3 w-3" />
                                  Add Sub-Domain
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleDelete("domain", domain.id)}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </div>

                            {/* Sub-Domains */}
                            {domain.expanded && domain.subDomains.length > 0 && (
                              <div className="ml-10 border-l-2 border-muted">
                                {domain.subDomains.map((subDomain) => (
                                  <div key={subDomain.id}>
                                    <div className="flex items-center justify-between p-3 hover:bg-muted/30 transition-colors">
                                      <div className="flex items-center gap-3 flex-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => toggleSubDomain(domain.id, subDomain.id)}
                                          className="p-0 h-6 w-6"
                                        >
                                          {subDomain.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        </Button>
                                        {subDomain.expanded ? <FolderOpen className="h-4 w-4 text-secondary" /> : <Folder className="h-4 w-4 text-muted-foreground" />}
                                        <div>
                                          <div className="font-medium text-sm">{subDomain.title}</div>
                                          <div className="text-xs text-muted-foreground">{subDomain.topics.length} topics</div>
                                        </div>
                                      </div>
                                      <div className="flex gap-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => {
                                            setSelectedDomain(domain.id);
                                            setSelectedSubDomain(subDomain.id);
                                            setTopicDialog(true);
                                          }}
                                        >
                                          <Plus className="mr-1 h-3 w-3" />
                                          Topic
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                          <Edit className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>

                                    {/* Topics */}
                                    {subDomain.expanded && subDomain.topics.length > 0 && (
                                      <div className="ml-10 border-l border-muted">
                                        {subDomain.topics.map((topic) => (
                                          <div key={topic.id} className="flex items-center justify-between p-3 hover:bg-muted/20 transition-colors">
                                            <div className="flex items-center gap-3">
                                              <FileText className="h-4 w-4 text-muted-foreground" />
                                              <div>
                                                <div className="text-sm font-medium">{topic.title}</div>
                                                <div className="text-xs text-muted-foreground">{topic.description}</div>
                                              </div>
                                            </div>
                                            <div className="flex gap-1">
                                              <Button variant="ghost" size="sm">
                                                <Edit className="h-3 w-3" />
                                              </Button>
                                              <Button variant="ghost" size="sm">
                                                <Trash2 className="h-3 w-3 text-destructive" />
                                              </Button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Sub-Domain Dialog */}
                <Dialog open={subDomainDialog} onOpenChange={setSubDomainDialog}>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Sub-Domain</DialogTitle>
                      <DialogDescription>Create a new sub-domain under the selected domain</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="subdomain-title">Sub-Domain Title</Label>
                        <Input 
                          id="subdomain-title" 
                          placeholder="e.g., Programming" 
                          value={subDomainForm.title}
                          onChange={(e) => setSubDomainForm({...subDomainForm, title: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="subdomain-desc">Description</Label>
                        <Textarea 
                          id="subdomain-desc" 
                          placeholder="Brief description" 
                          value={subDomainForm.description}
                          onChange={(e) => setSubDomainForm({...subDomainForm, description: e.target.value})}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setSubDomainDialog(false)}>Cancel</Button>
                      <Button onClick={handleAddSubDomain}>Create Sub-Domain</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                {/* Topic Dialog */}
                <Dialog open={topicDialog} onOpenChange={setTopicDialog}>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Topic</DialogTitle>
                      <DialogDescription>Create a new topic under the selected sub-domain</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="topic-title">Topic Title</Label>
                        <Input 
                          id="topic-title" 
                          placeholder="e.g., Object-Oriented Programming" 
                          value={topicForm.title}
                          onChange={(e) => setTopicForm({...topicForm, title: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="topic-desc">Description</Label>
                        <Textarea 
                          id="topic-desc" 
                          placeholder="Brief description" 
                          value={topicForm.description}
                          onChange={(e) => setTopicForm({...topicForm, description: e.target.value})}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setTopicDialog(false)}>Cancel</Button>
                      <Button onClick={handleAddTopic}>Create Topic</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </TabsContent>

              {/* Skills Tab - Hierarchical Category → Type → Skill */}
              <TabsContent value="skills" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <Breadcrumb>
                          <BreadcrumbList>
                            <BreadcrumbItem>
                              <BreadcrumbLink href="/master-data">Master Data</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              <BreadcrumbPage>Skills</BreadcrumbPage>
                            </BreadcrumbItem>
                          </BreadcrumbList>
                        </Breadcrumb>
                        <CardTitle className="mt-2">Skills Hierarchy</CardTitle>
                        <CardDescription>Category → Type → Skill structure (Hard/Soft/Strategy)</CardDescription>
                      </div>
                      
                      <div className="flex gap-2">
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="Hard Skills">Hard Skills</SelectItem>
                            <SelectItem value="Soft Skills">Soft Skills</SelectItem>
                            <SelectItem value="Strategy Skills">Strategy Skills</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Dialog open={skillTypeDialog} onOpenChange={setSkillTypeDialog}>
                          <DialogTrigger asChild>
                            <Button>
                              <Plus className="mr-2 h-4 w-4" />
                              Add Type
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Create Skill Type</DialogTitle>
                              <DialogDescription>Add a new skill type under a category</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="skill-category">Category *</Label>
                                <Select 
                                  value={skillTypeForm.category} 
                                  onValueChange={(value: SkillCategory) => setSkillTypeForm({...skillTypeForm, category: value})}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Hard Skills">Hard Skills</SelectItem>
                                    <SelectItem value="Soft Skills">Soft Skills</SelectItem>
                                    <SelectItem value="Strategy Skills">Strategy Skills</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="skilltype-name">Type Name *</Label>
                                <Input 
                                  id="skilltype-name" 
                                  placeholder="e.g., Programming Languages" 
                                  value={skillTypeForm.typeName}
                                  onChange={(e) => setSkillTypeForm({...skillTypeForm, typeName: e.target.value})}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="skilltype-desc">Description</Label>
                                <Textarea 
                                  id="skilltype-desc" 
                                  placeholder="Brief description" 
                                  value={skillTypeForm.description}
                                  onChange={(e) => setSkillTypeForm({...skillTypeForm, description: e.target.value})}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setSkillTypeDialog(false)}>Cancel</Button>
                              <Button onClick={handleAddSkillType}>Create Type</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {skillTypes.length === 0 ? (
                      <div className="text-center py-12">
                        <Layers className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">No skill types yet</h3>
                        <p className="text-muted-foreground mb-4">Create your first skill type to get started</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {(["Hard Skills", "Soft Skills", "Strategy Skills"] as SkillCategory[])
                          .filter(category => categoryFilter === "all" || categoryFilter === category)
                          .map(category => {
                            const categoryTypes = getFilteredSkillTypes().filter(t => t.category === category);
                            const isExpanded = expandedCategories.has(category);
                            
                            if (categoryTypes.length === 0 && categoryFilter !== "all") return null;
                            
                            return (
                              <Card key={category} className={`border-l-4 overflow-hidden ${getCategoryColor(category)}`}>
                                <CardHeader 
                                  className={`cursor-pointer hover:bg-accent/50 transition-colors ${getCategoryColor(category)}`}
                                  onClick={() => toggleCategory(category)}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      {isExpanded ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                                      {getCategoryIcon(category)}
                                      <div>
                                        <CardTitle className="text-lg">{category}</CardTitle>
                                        <CardDescription className="mt-1">
                                          {categoryTypes.length} types • {categoryTypes.reduce((sum, t) => sum + t.skills.length, 0)} skills
                                        </CardDescription>
                                      </div>
                                    </div>
                                    <Badge className={getCategoryColor(category)}>
                                      {category.split(' ')[0]}
                                    </Badge>
                                  </div>
                                </CardHeader>

                                {isExpanded && (
                                  <CardContent className="pt-4">
                                    {categoryTypes.length > 0 ? (
                                      <div className="space-y-3 pl-6">
                                        {categoryTypes.map((skillType) => (
                                          <Card key={skillType.id} className="border shadow-sm">
                                            <CardHeader className="pb-3 cursor-pointer hover:bg-accent/30 transition-colors" onClick={() => toggleSkillType(skillType.id)}>
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 flex-1">
                                                  {skillType.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                                  <Folder className={`h-4 w-4 ${skillType.expanded ? 'text-primary' : 'text-muted-foreground'}`} />
                                                  <div>
                                                    <CardTitle className="text-base">{skillType.typeName}</CardTitle>
                                                    <CardDescription className="text-xs">{skillType.skills.length} skills</CardDescription>
                                                  </div>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                  <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      setSelectedSkillType(skillType.id);
                                                      setSkillDialog(true);
                                                    }}
                                                  >
                                                    <Plus className="mr-1 h-3 w-3" />
                                                    Add
                                                  </Button>
                                                  <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                                    <Edit className="h-3 w-3" />
                                                  </Button>
                                                  <Button 
                                                    variant="ghost" 
                                                    size="sm" 
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      handleDelete("skillType", skillType.id);
                                                    }}
                                                  >
                                                    <Trash2 className="h-3 w-3 text-destructive" />
                                                  </Button>
                                                </div>
                                              </div>
                                            </CardHeader>

                                            {skillType.expanded && (
                                              <CardContent className="pt-0">
                                                {skillType.skills.length > 0 ? (
                                                  <div className="space-y-2 pl-6">
                                                    {skillType.skills.map((skill) => (
                                                      <div key={skill.id} className="flex items-center justify-between p-2 rounded-md border bg-card hover:bg-accent/20 transition-colors">
                                                        <div className="flex items-center gap-2">
                                                          <FileText className="h-4 w-4 text-muted-foreground" />
                                                          <div>
                                                            <p className="text-sm font-medium">{skill.name}</p>
                                                            <p className="text-xs text-muted-foreground">{skill.description}</p>
                                                          </div>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                          <Button variant="ghost" size="sm">
                                                            <Edit className="h-3 w-3" />
                                                          </Button>
                                                          <Button variant="ghost" size="sm">
                                                            <Trash2 className="h-3 w-3 text-destructive" />
                                                          </Button>
                                                        </div>
                                                      </div>
                                                    ))}
                                                  </div>
                                                ) : (
                                                  <p className="text-xs text-muted-foreground text-center py-3 pl-6">No skills yet</p>
                                                )}
                                              </CardContent>
                                            )}
                                          </Card>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-sm text-muted-foreground text-center py-4">No skill types in this category</p>
                                    )}
                                  </CardContent>
                                )}
                              </Card>
                            );
                          })}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Skill Dialog */}
                <Dialog open={skillDialog} onOpenChange={setSkillDialog}>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Skill</DialogTitle>
                      <DialogDescription>Create a new skill under the selected skill type</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="skill-name">Skill Name *</Label>
                        <Input 
                          id="skill-name" 
                          placeholder="e.g., JavaScript" 
                          value={skillForm.name}
                          onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="skill-desc">Description</Label>
                        <Textarea 
                          id="skill-desc" 
                          placeholder="Brief description of this skill" 
                          value={skillForm.description}
                          onChange={(e) => setSkillForm({...skillForm, description: e.target.value})}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setSkillDialog(false)}>Cancel</Button>
                      <Button onClick={handleAddSkill}>Create Skill</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </TabsContent>

              {/* Branches Tab */}
              <TabsContent value="branches" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <Breadcrumb>
                          <BreadcrumbList>
                            <BreadcrumbItem>
                              <BreadcrumbLink href="/master-data">Master Data</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              <BreadcrumbPage>Branches</BreadcrumbPage>
                            </BreadcrumbItem>
                          </BreadcrumbList>
                        </Breadcrumb>
                        <CardTitle className="mt-2">Academic Branches</CardTitle>
                        <CardDescription>Manage academic sectors for education approach</CardDescription>
                      </div>
                      
                      <Dialog open={branchDialog} onOpenChange={setBranchDialog}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Branch
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create Branch</DialogTitle>
                            <DialogDescription>Add a new academic branch</DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="branch-title">Title</Label>
                              <Input 
                                id="branch-title" 
                                placeholder="e.g., Engineering" 
                                value={branchForm.title}
                                onChange={(e) => setBranchForm({...branchForm, title: e.target.value})}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="branch-desc">Description</Label>
                              <Textarea 
                                id="branch-desc" 
                                placeholder="Brief description (optional)" 
                                value={branchForm.description}
                                onChange={(e) => setBranchForm({...branchForm, description: e.target.value})}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setBranchDialog(false)}>Cancel</Button>
                            <Button onClick={handleAddBranch}>Create Branch</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {branches.length === 0 ? (
                      <div className="text-center py-12">
                        <Database className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">No branches defined yet</h3>
                        <p className="text-muted-foreground mb-4">Create your first academic branch to get started</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Created Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {branches.map((branch) => (
                            <TableRow key={branch.id}>
                              <TableCell className="font-medium">{branch.title}</TableCell>
                              <TableCell className="text-muted-foreground">{branch.description}</TableCell>
                              <TableCell>{new Date(branch.createdDate).toLocaleDateString()}</TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleDelete("branch", branch.id)}
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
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
