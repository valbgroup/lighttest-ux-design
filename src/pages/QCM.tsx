import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Search, Edit, Trash2, Copy, Upload, FileText, Clock, TrendingUp, Image as ImageIcon, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const QCM = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [questionImage, setQuestionImage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const questions = [
    { id: 1, title: "What is React?", domain: "Computer Science", difficulty: "Easy", language: "EN", used: 12, created: "2024-01-15", image: null },
    { id: 2, title: "Explain async/await", domain: "Programming", difficulty: "Medium", language: "EN", used: 8, created: "2024-01-20", image: null },
    { id: 3, title: "What is polymorphism?", domain: "OOP Concepts", difficulty: "Hard", language: "EN", used: 5, created: "2024-02-01", image: null },
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG, PNG, or WEBP image.",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Image must be less than 5MB.",
        variant: "destructive"
      });
      return;
    }

    // Simulate upload with progress
    setIsUploading(true);
    setUploadProgress(0);
    
    const reader = new FileReader();
    reader.onloadstart = () => setUploadProgress(20);
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const progress = 20 + (e.loaded / e.total) * 60;
        setUploadProgress(progress);
      }
    };
    reader.onload = (e) => {
      setUploadProgress(100);
      setTimeout(() => {
        setQuestionImage(e.target?.result as string);
        setIsUploading(false);
        setUploadProgress(0);
      }, 300);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setQuestionImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCreateQuestion = () => {
    toast({
      title: "Question created",
      description: "Your question has been saved successfully.",
    });
    setQuestionImage(null);
    setIsCreateDialogOpen(false);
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
                <h1 className="text-3xl font-bold text-foreground">QCM Management</h1>
                <p className="text-muted-foreground mt-1">Create, classify, and manage your question bank</p>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="mr-2 h-4 w-4" />
                  Import Excel
                </Button>
                
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Question
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Create New Question</DialogTitle>
                      <DialogDescription>Fill in the details to create a new QCM question</DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid gap-6 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="question">Question Text *</Label>
                        <Textarea 
                          id="question" 
                          placeholder="Enter your question here..." 
                          className="min-h-[100px]"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="image">Upload Image (optional)</Label>
                        <div className="space-y-3">
                          {!questionImage ? (
                            <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                              <input
                                ref={fileInputRef}
                                type="file"
                                id="image"
                                accept="image/jpeg,image/jpg,image/png,image/webp"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                              <label htmlFor="image" className="cursor-pointer flex flex-col items-center">
                                <ImageIcon className="h-10 w-10 text-muted-foreground mb-2" />
                                <p className="text-sm font-medium mb-1">Click to upload image</p>
                                <p className="text-xs text-muted-foreground">JPG, PNG, WEBP (max 5MB)</p>
                              </label>
                            </div>
                          ) : (
                            <div className="relative border rounded-lg overflow-hidden">
                              <img 
                                src={questionImage} 
                                alt="Question illustration" 
                                className="w-full h-48 object-cover"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                className="absolute top-2 right-2"
                                onClick={handleRemoveImage}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                          
                          {isUploading && (
                            <div className="space-y-2">
                              <Progress value={uploadProgress} className="h-2" />
                              <p className="text-xs text-muted-foreground text-center">Uploading... {Math.round(uploadProgress)}%</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="domain">Domain *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select domain" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cs">Computer Science</SelectItem>
                              <SelectItem value="math">Mathematics</SelectItem>
                              <SelectItem value="business">Business</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="difficulty">Difficulty *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select difficulty" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="easy">Easy</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="hard">Hard</SelectItem>
                              <SelectItem value="expert">Expert</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label>Answer Choices *</Label>
                        {["A", "B", "C", "D"].map((letter) => (
                          <div key={letter} className="flex items-center gap-2">
                            <span className="text-sm font-medium w-6">{letter}.</span>
                            <Input placeholder={`Answer ${letter}`} />
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="correct">Correct Answer *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select correct answer" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="a">A</SelectItem>
                            <SelectItem value="b">B</SelectItem>
                            <SelectItem value="c">C</SelectItem>
                            <SelectItem value="d">D</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="explanation">Explanation *</Label>
                        <Textarea 
                          id="explanation" 
                          placeholder="Explain why this is the correct answer..." 
                          className="min-h-[80px]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="language">Language *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="fr">Français</SelectItem>
                              <SelectItem value="ar">العربية</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="status">Status *</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="published">Published</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateQuestion}>
                        Create Question
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">247</div>
                  <p className="text-xs text-muted-foreground mt-1">+12 this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Published</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">189</div>
                  <p className="text-xs text-muted-foreground mt-1">76% of total</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Most Used</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45</div>
                  <p className="text-xs text-muted-foreground mt-1">Times in tests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Draft</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">58</div>
                  <p className="text-xs text-muted-foreground mt-1">Pending review</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="list" className="w-full">
              <TabsList>
                <TabsTrigger value="list">Question List</TabsTrigger>
                <TabsTrigger value="classification">Classification</TabsTrigger>
                <TabsTrigger value="import">Import</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              {/* Question List Tab */}
              <TabsContent value="list" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Question Bank</CardTitle>
                      <div className="flex gap-2">
                        <Select>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by domain" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Domains</SelectItem>
                            <SelectItem value="cs">Computer Science</SelectItem>
                            <SelectItem value="math">Mathematics</SelectItem>
                          </SelectContent>
                        </Select>
                        <Select>
                          <SelectTrigger className="w-[150px]">
                            <SelectValue placeholder="Difficulty" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Levels</SelectItem>
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mb-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search questions..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12"></TableHead>
                          <TableHead>Question</TableHead>
                          <TableHead>Domain</TableHead>
                          <TableHead>Difficulty</TableHead>
                          <TableHead>Language</TableHead>
                          <TableHead>Used</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {questions.map((question) => (
                          <TableRow key={question.id}>
                            <TableCell>
                              {question.image && (
                                <div className="w-10 h-10 rounded overflow-hidden border">
                                  <img src={question.image} alt="" className="w-full h-full object-cover" />
                                </div>
                              )}
                            </TableCell>
                            <TableCell className="font-medium max-w-xs truncate">
                              <div className="flex items-center gap-2">
                                {question.title}
                              </div>
                            </TableCell>
                            <TableCell>{question.domain}</TableCell>
                            <TableCell>
                              <Badge variant={
                                question.difficulty === "Easy" ? "secondary" :
                                question.difficulty === "Medium" ? "default" : "destructive"
                              }>
                                {question.difficulty}
                              </Badge>
                            </TableCell>
                            <TableCell>{question.language}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3 text-muted-foreground" />
                                {question.used}
                              </div>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{question.created}</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Copy className="h-4 w-4" />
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

              {/* Classification Tab */}
              <TabsContent value="classification" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Question Classification</CardTitle>
                    <CardDescription>Organize questions by domains, skills, and competencies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Classification Tree View</h3>
                      <p className="text-muted-foreground mb-4">Drag and drop questions to organize by hierarchy</p>
                      <Button>Open Classification View</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Import Tab */}
              <TabsContent value="import" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Bulk Import Questions</CardTitle>
                    <CardDescription>Import multiple questions from Excel file</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed rounded-lg p-12 text-center">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Upload Excel File</h3>
                      <p className="text-muted-foreground mb-4">Support for .xlsx and .xls formats</p>
                      <div className="space-y-2">
                        <Button>
                          <Upload className="mr-2 h-4 w-4" />
                          Choose File
                        </Button>
                        <div className="text-sm text-muted-foreground">
                          or drag and drop your file here
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* History Tab */}
              <TabsContent value="history" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Question Usage History</CardTitle>
                    <CardDescription>Track where and when questions were used</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Clock className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Select a question to view history</h3>
                      <p className="text-muted-foreground">See usage statistics, test performance, and analytics</p>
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

export default QCM;
