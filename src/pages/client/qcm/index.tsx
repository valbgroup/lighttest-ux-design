import { useState, useRef, useEffect } from "react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Plus, Search, Edit, Trash2, Copy, Upload, FileText, Clock, TrendingUp, Image as ImageIcon, X, Filter, ChevronDown, ChevronRight, CheckCircle2, Circle, PlayCircle, Globe, Tag, Folder, Award, ShoppingBasket } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getQuestions, createQuestion, Question } from "@/services/api/questionService";

// Types
type QuestionStatus = "Draft" | "Verified" | "Activated" | "Published";

type Basket = {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  lastUpdated: string;
};

// Frontend question form type (matches the form structure)
type QuestionFormData = {
  title: string;
  statement: string;
  image: string | null;
  choiceA: string;
  choiceB: string;
  choiceC: string;
  choiceD: string;
  correctChoice: "A" | "B" | "C" | "D" | null;
  explanation: string;
  domains: string[];
  skills: string[];
  tags: string[];
  language: string;
  status: QuestionStatus;
  basketId: string | null;
  difficulty: string;
  usedCount: number;
  createdDate: string;
  updatedDate: string;
};

type FilterCondition = {
  id: string;
  field: string;
  operator: string;
  value: string;
  connector: "AND" | "OR";
};

// Mock hierarchical data
const mockDomains = [
  {
    id: "d1",
    title: "Computer Science",
    subDomains: [
      {
        id: "sd1",
        title: "Programming",
        topics: [
          { id: "t1", title: "Object-Oriented Programming" },
          { id: "t2", title: "Functional Programming" },
        ],
      },
      {
        id: "sd2",
        title: "Data Structures",
        topics: [{ id: "t3", title: "Arrays & Lists" }],
      },
    ],
  },
  {
    id: "d2",
    title: "Mathematics",
    subDomains: [
      {
        id: "sd3",
        title: "Algebra",
        topics: [{ id: "t4", title: "Linear Equations" }],
      },
    ],
  },
];

const mockSkills = [
  {
    category: "Hard Skills",
    types: [
      {
        id: "st1",
        title: "Programming Languages",
        skills: [
          { id: "s1", title: "Java" },
          { id: "s2", title: "Python" },
        ],
      },
    ],
  },
  {
    category: "Soft Skills",
    types: [
      {
        id: "st2",
        title: "Communication",
        skills: [{ id: "s3", title: "Leadership" }],
      },
    ],
  },
  {
    category: "Strategy Skills",
    types: [
      {
        id: "st3",
        title: "Management",
        skills: [{ id: "s4", title: "Project Management" }],
      },
    ],
  },
];

const QCM = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isBasketDialogOpen, setIsBasketDialogOpen] = useState(false);
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [creatingQuestion, setCreatingQuestion] = useState(false);
  
  // Question form state
  const [questionForm, setQuestionForm] = useState<Partial<QuestionFormData>>({
    title: "",
    statement: "",
    choiceA: "",
    choiceB: "",
    choiceC: "",
    choiceD: "",
    correctChoice: null,
    explanation: "",
    domains: [],
    skills: [],
    tags: [],
    language: "en",
    status: "Draft",
    basketId: null,
    difficulty: "medium",
    usedCount: 0,
    createdDate: new Date().toISOString().split('T')[0],
    updatedDate: new Date().toISOString().split('T')[0],
  });
  
  const [questionImage, setQuestionImage] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Tag input
  const [tagInput, setTagInput] = useState("");
  
  // Basket form
  const [basketForm, setBasketForm] = useState({ title: "", description: "" });
  
  // Advanced filters
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [sortField, setSortField] = useState("updatedDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  
  // Expanded states for tree pickers
  const [expandedDomains, setExpandedDomains] = useState<Set<string>>(new Set());
  const [expandedSubDomains, setExpandedSubDomains] = useState<Set<string>>(new Set());
  const [expandedSkillCategories, setExpandedSkillCategories] = useState<Set<string>>(new Set());
  const [expandedSkillTypes, setExpandedSkillTypes] = useState<Set<string>>(new Set());
  
  // Mock data for baskets (until backend baskets are implemented)
  const [baskets, setBaskets] = useState<Basket[]>([
    { id: "b1", title: "Java Fundamentals", description: "Basic Java questions", questionCount: 25, lastUpdated: "2024-03-01" },
    { id: "b2", title: "Advanced Algorithms", description: "Complex algorithm questions", questionCount: 18, lastUpdated: "2024-03-05" },
  ]);
  
  // Real questions from backend
  const [questions, setQuestions] = useState<Question[]>([]);

  // Load questions on component mount and when search/filters change
  useEffect(() => {
    loadQuestions();
  }, [searchQuery]);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const fetchedQuestions = await getQuestions({
        search: searchQuery
      });
      setQuestions(fetchedQuestions);
    } catch (error) {
      console.error('Error loading questions:', error);
      toast({
        title: "Error loading questions",
        description: "Failed to load questions from database",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Image upload handlers
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG, PNG, or WEBP image.",
        variant: "destructive"
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Image must be less than 5MB.",
        variant: "destructive"
      });
      return;
    }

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

  // Tag handlers
  const handleAddTag = () => {
    if (tagInput.trim() && questionForm.tags && !questionForm.tags.includes(tagInput.trim())) {
      setQuestionForm({
        ...questionForm,
        tags: [...questionForm.tags, tagInput.trim()]
      });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setQuestionForm({
      ...questionForm,
      tags: questionForm.tags?.filter(t => t !== tag) || []
    });
  };

  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Tree selection handlers
  const toggleDomain = (domainId: string) => {
    const newExpanded = new Set(expandedDomains);
    if (newExpanded.has(domainId)) {
      newExpanded.delete(domainId);
    } else {
      newExpanded.add(domainId);
    }
    setExpandedDomains(newExpanded);
  };

  const toggleSubDomain = (subDomainId: string) => {
    const newExpanded = new Set(expandedSubDomains);
    if (newExpanded.has(subDomainId)) {
      newExpanded.delete(subDomainId);
    } else {
      newExpanded.add(subDomainId);
    }
    setExpandedSubDomains(newExpanded);
  };

  const toggleTopicSelection = (topicId: string) => {
    const domains = questionForm.domains || [];
    if (domains.includes(topicId)) {
      setQuestionForm({
        ...questionForm,
        domains: domains.filter(d => d !== topicId)
      });
    } else {
      setQuestionForm({
        ...questionForm,
        domains: [...domains, topicId]
      });
    }
  };

  const toggleSkillCategory = (category: string) => {
    const newExpanded = new Set(expandedSkillCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedSkillCategories(newExpanded);
  };

  const toggleSkillType = (typeId: string) => {
    const newExpanded = new Set(expandedSkillTypes);
    if (newExpanded.has(typeId)) {
      newExpanded.delete(typeId);
    } else {
      newExpanded.add(typeId);
    }
    setExpandedSkillTypes(newExpanded);
  };

  const toggleSkillSelection = (skillId: string) => {
    const skills = questionForm.skills || [];
    if (skills.includes(skillId)) {
      setQuestionForm({
        ...questionForm,
        skills: skills.filter(s => s !== skillId)
      });
    } else {
      setQuestionForm({
        ...questionForm,
        skills: [...skills, skillId]
      });
    }
  };

  // Get readable names for selected items
  const getTopicName = (topicId: string) => {
    for (const domain of mockDomains) {
      for (const subDomain of domain.subDomains) {
        const topic = subDomain.topics.find(t => t.id === topicId);
        if (topic) return `${domain.title} > ${subDomain.title} > ${topic.title}`;
      }
    }
    return topicId;
  };

  const getSkillName = (skillId: string) => {
    for (const category of mockSkills) {
      for (const type of category.types) {
        const skill = type.skills.find(s => s.id === skillId);
        if (skill) return `${category.category} > ${type.title} > ${skill.title}`;
      }
    }
    return skillId;
  };

  // Status workflow validation
  const canTransitionToVerified = () => {
    return questionForm.statement &&
           questionForm.choiceA &&
           questionForm.choiceB &&
           questionForm.choiceC &&
           questionForm.choiceD &&
           questionForm.correctChoice &&
           questionForm.explanation &&
           questionForm.language;
  };

  const canTransitionToActivated = () => {
    return questionForm.status === "Verified";
  };

  const handleStatusChange = (newStatus: QuestionStatus) => {
    if (newStatus === "Verified" && !canTransitionToVerified()) {
      toast({
        title: "Cannot verify",
        description: "Please fill all mandatory fields and select a correct answer.",
        variant: "destructive"
      });
      return;
    }
    
    if (newStatus === "Activated" && !canTransitionToActivated()) {
      toast({
        title: "Cannot activate",
        description: "Question must be verified first.",
        variant: "destructive"
      });
      return;
    }
    
    setQuestionForm({ ...questionForm, status: newStatus });
    toast({
      title: "Status updated",
      description: `Question status changed to ${newStatus}`,
    });
  };

  // Utility to decode JWT token
  const decodeToken = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  };

  // CRUD handlers
  const handleCreateQuestion = async () => {
    if (!canTransitionToVerified() && questionForm.status !== "Draft") {
      toast({
        title: "Validation error",
        description: "Please fill all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Check if user is authenticated
    const token = localStorage.getItem('accessToken');
    if (!token) {
      toast({
        title: "Authentication required",
        description: "Please log in to create questions.",
        variant: "destructive"
      });
      return;
    }

    // Decode and log token contents for debugging
    const tokenData = decodeToken(token);
    console.log('Token data:', tokenData);
    if (!tokenData?.workspaceId && !tokenData?.sub) {
      console.warn('Token missing workspaceId or sub (user ID)');
    }

    setCreatingQuestion(true);
    
    try {
      // Map frontend form data to backend expected format
      const backendQuestionData = {
        text: questionForm.statement || questionForm.title || "",
        explanation: questionForm.explanation || "",
        domain: null,
        subdomain: null,
        skill: null,
        difficulty: null,
        languageCode: questionForm.language || "en",
        status: "active",
        choices: [
          { id: "A", text: questionForm.choiceA || "" },
          { id: "B", text: questionForm.choiceB || "" },
          { id: "C", text: questionForm.choiceC || "" },
          { id: "D", text: questionForm.choiceD || "" },
        ],
        correctAnswer: questionForm.correctChoice || null,
      };

      console.log('Sending question data:', backendQuestionData);
      const createdQuestion = await createQuestion(backendQuestionData);
      
      if (createdQuestion) {
        toast({
          title: "Question created",
          description: "Your question has been saved successfully.",
        });
        
        // Refresh questions list
        await loadQuestions();
        
        // Reset form
        setQuestionForm({
          title: "",
          statement: "",
          choiceA: "",
          choiceB: "",
          choiceC: "",
          choiceD: "",
          correctChoice: null,
          explanation: "",
          domains: [],
          skills: [],
          tags: [],
          language: "en",
          status: "Draft",
          basketId: null,
          difficulty: "medium",
          usedCount: 0,
          createdDate: new Date().toISOString().split('T')[0],
          updatedDate: new Date().toISOString().split('T')[0],
        });
        setQuestionImage(null);
        setIsCreateDialogOpen(false);
      } else {
        toast({
          title: "Error creating question",
          description: "Failed to save question to database.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error creating question:', error);
      toast({
        title: "Error creating question",
        description: error instanceof Error ? error.message : "An unexpected error occurred.",
        variant: "destructive"
      });
    } finally {
      setCreatingQuestion(false);
    }
  };

  const handleCreateBasket = () => {
    if (!basketForm.title) {
      toast({
        title: "Validation error",
        description: "Please enter a basket title.",
        variant: "destructive"
      });
      return;
    }

    const newBasket: Basket = {
      id: `b${baskets.length + 1}`,
      title: basketForm.title,
      description: basketForm.description,
      questionCount: 0,
      lastUpdated: new Date().toISOString().split('T')[0],
    };

    setBaskets([...baskets, newBasket]);
    setBasketForm({ title: "", description: "" });
    setIsBasketDialogOpen(false);
    
    toast({
      title: "Basket created",
      description: "Question basket created successfully.",
    });
  };

  // Advanced filter handlers
  const addFilterCondition = () => {
    const newCondition: FilterCondition = {
      id: `fc${filterConditions.length + 1}`,
      field: "domain",
      operator: "equals",
      value: "",
      connector: "AND",
    };
    setFilterConditions([...filterConditions, newCondition]);
  };

  const updateFilterCondition = (id: string, updates: Partial<FilterCondition>) => {
    setFilterConditions(filterConditions.map(fc => 
      fc.id === id ? { ...fc, ...updates } : fc
    ));
  };

  const removeFilterCondition = (id: string) => {
    setFilterConditions(filterConditions.filter(fc => fc.id !== id));
  };

  const clearAllFilters = () => {
    setFilterConditions([]);
  };

  // Status badge helpers
  const getStatusColor = (status: QuestionStatus) => {
    switch (status) {
      case "Draft": return "secondary";
      case "Verified": return "default";
      case "Activated": return "secondary";
      case "Published": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: QuestionStatus) => {
    switch (status) {
      case "Draft": return <Circle className="h-3 w-3" />;
      case "Verified": return <CheckCircle2 className="h-3 w-3" />;
      case "Activated": return <PlayCircle className="h-3 w-3" />;
      case "Published": return <Globe className="h-3 w-3" />;
      default: return <Circle className="h-3 w-3" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">QCM Management</h1>
                <p className="text-muted-foreground mt-1">Create and manage your question bank</p>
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
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Create New Question</DialogTitle>
                      <DialogDescription>Fill in the details to create a new QCM question</DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid gap-6 py-4">
                      {/* Question Statement */}
                      <div className="grid gap-2">
                        <Label htmlFor="statement">Question Statement *</Label>
                        <Textarea 
                          id="statement" 
                          placeholder="Enter your question here..." 
                          className="min-h-[100px]"
                          value={questionForm.statement}
                          onChange={(e) => setQuestionForm({ ...questionForm, statement: e.target.value })}
                        />
                      </div>

                      {/* Image Upload */}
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

                      {/* Answer Choices with Radio Button for Correct Answer */}
                      <div className="space-y-3">
                        <Label>Answer Choices * (Select the correct answer)</Label>
                        <RadioGroup
                          value={questionForm.correctChoice || ""}
                          onValueChange={(value) => setQuestionForm({ ...questionForm, correctChoice: value as "A" | "B" | "C" | "D" })}
                        >
                          {["A", "B", "C", "D"].map((letter) => (
                            <div key={letter} className="flex items-center gap-3 p-3 border rounded-lg">
                              <RadioGroupItem value={letter} id={`choice-${letter}`} />
                              <Label htmlFor={`choice-${letter}`} className="text-sm font-medium w-6 cursor-pointer">
                                {letter}.
                              </Label>
                              <Input 
                                placeholder={`Answer ${letter}`}
                                value={questionForm[`choice${letter}` as keyof typeof questionForm] as string || ""}
                                onChange={(e) => setQuestionForm({ 
                                  ...questionForm, 
                                  [`choice${letter}`]: e.target.value 
                                })}
                                className="flex-1"
                              />
                            </div>
                          ))}
                        </RadioGroup>
                        {questionForm.correctChoice && (
                          <p className="text-xs text-muted-foreground">
                            ✓ Correct answer: Choice {questionForm.correctChoice}
                          </p>
                        )}
                      </div>

                      {/* Explanation */}
                      <div className="grid gap-2">
                        <Label htmlFor="explanation">Explanation *</Label>
                        <Textarea 
                          id="explanation" 
                          placeholder="Explain why this is the correct answer..." 
                          className="min-h-[80px]"
                          value={questionForm.explanation}
                          onChange={(e) => setQuestionForm({ ...questionForm, explanation: e.target.value })}
                        />
                      </div>

                      {/* Domains Multi-Select Tree */}
                      <div className="grid gap-2">
                        <Label>Domains / Topics (Multi-select)</Label>
                        <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                          {mockDomains.map((domain) => (
                            <div key={domain.id} className="mb-2">
                              <div 
                                className="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded"
                                onClick={() => toggleDomain(domain.id)}
                              >
                                {expandedDomains.has(domain.id) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                <Folder className="h-4 w-4 text-primary" />
                                <span className="font-medium">{domain.title}</span>
                              </div>
                              {expandedDomains.has(domain.id) && (
                                <div className="ml-6 mt-1">
                                  {domain.subDomains.map((subDomain) => (
                                    <div key={subDomain.id} className="mb-1">
                                      <div 
                                        className="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded"
                                        onClick={() => toggleSubDomain(subDomain.id)}
                                      >
                                        {expandedSubDomains.has(subDomain.id) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        <Folder className="h-4 w-4 text-secondary" />
                                        <span className="text-sm">{subDomain.title}</span>
                                      </div>
                                      {expandedSubDomains.has(subDomain.id) && (
                                        <div className="ml-6 mt-1 space-y-1">
                                          {subDomain.topics.map((topic) => (
                                            <div key={topic.id} className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                                              <Checkbox
                                                checked={questionForm.domains?.includes(topic.id)}
                                                onCheckedChange={() => toggleTopicSelection(topic.id)}
                                              />
                                              <FileText className="h-3 w-3 text-muted-foreground" />
                                              <span className="text-sm">{topic.title}</span>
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
                        {questionForm.domains && questionForm.domains.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {questionForm.domains.map((topicId) => (
                              <Badge key={topicId} variant="secondary" className="gap-1">
                                {getTopicName(topicId)}
                                <X 
                                  className="h-3 w-3 cursor-pointer" 
                                  onClick={() => toggleTopicSelection(topicId)}
                                />
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Skills Multi-Select Tree */}
                      <div className="grid gap-2">
                        <Label>Skills (Multi-select)</Label>
                        <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                          {mockSkills.map((category) => (
                            <div key={category.category} className="mb-2">
                              <div 
                                className="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded"
                                onClick={() => toggleSkillCategory(category.category)}
                              >
                                {expandedSkillCategories.has(category.category) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                <Award className="h-4 w-4 text-accent" />
                                <span className="font-medium">{category.category}</span>
                              </div>
                              {expandedSkillCategories.has(category.category) && (
                                <div className="ml-6 mt-1">
                                  {category.types.map((type) => (
                                    <div key={type.id} className="mb-1">
                                      <div 
                                        className="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded"
                                        onClick={() => toggleSkillType(type.id)}
                                      >
                                        {expandedSkillTypes.has(type.id) ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        <Award className="h-4 w-4 text-secondary" />
                                        <span className="text-sm">{type.title}</span>
                                      </div>
                                      {expandedSkillTypes.has(type.id) && (
                                        <div className="ml-6 mt-1 space-y-1">
                                          {type.skills.map((skill) => (
                                            <div key={skill.id} className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                                              <Checkbox
                                                checked={questionForm.skills?.includes(skill.id)}
                                                onCheckedChange={() => toggleSkillSelection(skill.id)}
                                              />
                                              <Award className="h-3 w-3 text-muted-foreground" />
                                              <span className="text-sm">{skill.title}</span>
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
                        {questionForm.skills && questionForm.skills.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {questionForm.skills.map((skillId) => (
                              <Badge key={skillId} variant="secondary" className="gap-1">
                                {getSkillName(skillId)}
                                <X 
                                  className="h-3 w-3 cursor-pointer" 
                                  onClick={() => toggleSkillSelection(skillId)}
                                />
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Tags Input */}
                      <div className="grid gap-2">
                        <Label htmlFor="tags">Tags (Keywords)</Label>
                        <div className="flex gap-2">
                          <Input
                            id="tags"
                            placeholder="Add tags (press Enter or comma)"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyPress={handleTagKeyPress}
                            onBlur={handleAddTag}
                          />
                          <Button type="button" variant="outline" onClick={handleAddTag}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        {questionForm.tags && questionForm.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {questionForm.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="gap-1">
                                <Tag className="h-3 w-3" />
                                {tag}
                                <X 
                                  className="h-3 w-3 cursor-pointer" 
                                  onClick={() => handleRemoveTag(tag)}
                                />
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Settings Row */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="basket">Question Basket</Label>
                          <Select
                            value={questionForm.basketId || ""}
                            onValueChange={(value) => setQuestionForm({ ...questionForm, basketId: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select basket (optional)" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">No basket</SelectItem>
                              {baskets.map((basket) => (
                                <SelectItem key={basket.id} value={basket.id}>
                                  {basket.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid gap-2">
                          <Label htmlFor="difficulty">Difficulty *</Label>
                          <Select
                            value={questionForm.difficulty}
                            onValueChange={(value) => setQuestionForm({ ...questionForm, difficulty: value })}
                          >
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

                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="language">Language *</Label>
                          <Select
                            value={questionForm.language}
                            onValueChange={(value) => setQuestionForm({ ...questionForm, language: value })}
                          >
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
                          <Select
                            value={questionForm.status}
                            onValueChange={(value) => handleStatusChange(value as QuestionStatus)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Draft">Draft (grey)</SelectItem>
                              <SelectItem value="Verified">Verified (blue)</SelectItem>
                              <SelectItem value="Activated">Activated (green)</SelectItem>
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-muted-foreground">
                            Published status is set automatically when used in a test
                          </p>
                        </div>
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} disabled={creatingQuestion}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateQuestion} disabled={creatingQuestion}>
                        {creatingQuestion ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                            Creating...
                          </>
                        ) : (
                          'Create Question'
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{questions.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">{loading ? 'Loading...' : 'From database'}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Draft</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{questions.filter(q => q.status === 'draft').length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Pending review</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Verified</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{questions.filter(q => q.status === 'verified').length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Ready to activate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Activated</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{questions.filter(q => q.status === 'active').length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Available for tests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Published</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{questions.filter(q => q.status === 'published').length}</div>
                  <p className="text-xs text-muted-foreground mt-1">In active tests</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="list" className="w-full">
              <TabsList>
                <TabsTrigger value="list">Question List</TabsTrigger>
                <TabsTrigger value="baskets">Question Baskets</TabsTrigger>
                <TabsTrigger value="import">Import</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              {/* Question List Tab */}
              <TabsContent value="list" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Question Bank</CardTitle>
                      <Sheet open={isAdvancedFilterOpen} onOpenChange={setIsAdvancedFilterOpen}>
                        <SheetTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Filter className="mr-2 h-4 w-4" />
                            Advanced Filters
                            {filterConditions.length > 0 && (
                              <Badge variant="secondary" className="ml-2">
                                {filterConditions.length}
                              </Badge>
                            )}
                          </Button>
                        </SheetTrigger>
                        <SheetContent className="w-[500px] sm:max-w-[500px] overflow-y-auto">
                          <SheetHeader>
                            <SheetTitle>Advanced Filters</SheetTitle>
                            <SheetDescription>
                              Build complex queries with AND/OR conditions
                            </SheetDescription>
                          </SheetHeader>
                          
                          <div className="mt-6 space-y-4">
                            {/* Sort Options */}
                            <div className="space-y-2">
                              <Label>Sort By</Label>
                              <div className="grid grid-cols-2 gap-2">
                                <Select value={sortField} onValueChange={setSortField}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="updatedDate">Updated Date</SelectItem>
                                    <SelectItem value="title">Title</SelectItem>
                                    <SelectItem value="status">Status</SelectItem>
                                    <SelectItem value="usedCount">Usage Count</SelectItem>
                                  </SelectContent>
                                </Select>
                                <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as "asc" | "desc")}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="desc">Descending</SelectItem>
                                    <SelectItem value="asc">Ascending</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <Separator />

                            {/* Filter Conditions */}
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <Label>Filter Conditions</Label>
                                <Button variant="outline" size="sm" onClick={addFilterCondition}>
                                  <Plus className="h-4 w-4 mr-1" />
                                  Add Condition
                                </Button>
                              </div>

                              {filterConditions.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                  No filters applied. Click "Add Condition" to start.
                                </p>
                              ) : (
                                <div className="space-y-3">
                                  {filterConditions.map((condition, index) => (
                                    <Card key={condition.id} className="p-3">
                                      {index > 0 && (
                                        <div className="mb-2">
                                          <Select
                                            value={condition.connector}
                                            onValueChange={(value) => updateFilterCondition(condition.id, { connector: value as "AND" | "OR" })}
                                          >
                                            <SelectTrigger className="w-24 h-7 text-xs">
                                              <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="AND">AND</SelectItem>
                                              <SelectItem value="OR">OR</SelectItem>
                                            </SelectContent>
                                          </Select>
                                        </div>
                                      )}
                                      
                                      <div className="grid gap-2">
                                        <Select
                                          value={condition.field}
                                          onValueChange={(value) => updateFilterCondition(condition.id, { field: value })}
                                        >
                                          <SelectTrigger>
                                            <SelectValue placeholder="Select field" />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="domain">Domain</SelectItem>
                                            <SelectItem value="subdomain">SubDomain</SelectItem>
                                            <SelectItem value="topic">Topic</SelectItem>
                                            <SelectItem value="skillCategory">Skill Category</SelectItem>
                                            <SelectItem value="skillType">Skill Type</SelectItem>
                                            <SelectItem value="skill">Skill</SelectItem>
                                            <SelectItem value="language">Language</SelectItem>
                                            <SelectItem value="status">Status</SelectItem>
                                            <SelectItem value="difficulty">Difficulty</SelectItem>
                                            <SelectItem value="basket">Basket</SelectItem>
                                            <SelectItem value="tags">Tags</SelectItem>
                                            <SelectItem value="createdBy">Created By</SelectItem>
                                            <SelectItem value="updatedDate">Updated Date</SelectItem>
                                          </SelectContent>
                                        </Select>

                                        <div className="grid grid-cols-2 gap-2">
                                          <Select
                                            value={condition.operator}
                                            onValueChange={(value) => updateFilterCondition(condition.id, { operator: value })}
                                          >
                                            <SelectTrigger>
                                              <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="equals">Equals</SelectItem>
                                              <SelectItem value="contains">Contains</SelectItem>
                                              <SelectItem value="startsWith">Starts with</SelectItem>
                                              <SelectItem value="in">In</SelectItem>
                                            </SelectContent>
                                          </Select>

                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeFilterCondition(condition.id)}
                                          >
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                          </Button>
                                        </div>

                                        <Input
                                          placeholder="Enter value..."
                                          value={condition.value}
                                          onChange={(e) => updateFilterCondition(condition.id, { value: e.target.value })}
                                        />
                                      </div>
                                    </Card>
                                  ))}
                                </div>
                              )}
                            </div>

                            {filterConditions.length > 0 && (
                              <>
                                <Separator />
                                <div className="flex justify-between">
                                  <Button variant="outline" onClick={clearAllFilters}>
                                    Clear All
                                  </Button>
                                  <Button onClick={() => setIsAdvancedFilterOpen(false)}>
                                    Apply Filters
                                  </Button>
                                </div>
                              </>
                            )}
                          </div>
                        </SheetContent>
                      </Sheet>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {/* Active Filters Display */}
                    {filterConditions.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {filterConditions.map((condition) => (
                          <Badge key={condition.id} variant="secondary" className="gap-1">
                            {condition.field} {condition.operator} "{condition.value}"
                            <X 
                              className="h-3 w-3 cursor-pointer" 
                              onClick={() => removeFilterCondition(condition.id)}
                            />
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Search Bar */}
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

                    {/* Questions Table */}
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12"></TableHead>
                          <TableHead>Question</TableHead>
                          <TableHead>Domain</TableHead>
                          <TableHead>Difficulty</TableHead>
                          <TableHead>Language</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {loading ? (
                          <TableRow>
                            <TableCell colSpan={7} className="text-center py-8">
                              <div className="flex items-center justify-center">
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                                <span>Loading questions...</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : questions.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={7} className="text-center py-8">
                              <div className="text-muted-foreground">
                                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                <p>No questions found</p>
                                <p className="text-sm">Create your first question to get started</p>
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : (
                          questions.map((question) => (
                            <TableRow key={question.id}>
                              <TableCell>
                                {questionImage && (
                                  <div className="w-10 h-10 rounded overflow-hidden border">
                                    <img src={questionImage} alt="" className="w-full h-full object-cover" />
                                  </div>
                                )}
                              </TableCell>
                              <TableCell className="font-medium max-w-md">
                                <div className="truncate">{question.text}</div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className="text-xs">
                                  {question.domain || 'General'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={
                                  question.difficulty === "easy" ? "secondary" :
                                  question.difficulty === "medium" ? "default" : "destructive"
                                }>
                                  {question.difficulty || 'Medium'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant="secondary" className="text-xs">
                                  {question.languageCode?.toUpperCase() || 'EN'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={getStatusColor(question.status || 'draft')} className="gap-1">
                                  {getStatusIcon(question.status as QuestionStatus || 'Draft')}
                                  {question.status || 'draft'}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                  <Button variant="ghost" size="sm" disabled>
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" disabled>
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" disabled>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Question Baskets Tab */}
              <TabsContent value="baskets" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Question Baskets</CardTitle>
                        <CardDescription>Organize questions into reusable groups</CardDescription>
                      </div>
                      <Dialog open={isBasketDialogOpen} onOpenChange={setIsBasketDialogOpen}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Basket
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create Question Basket</DialogTitle>
                            <DialogDescription>Create a new basket to organize questions</DialogDescription>
                          </DialogHeader>
                          
                          <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                              <Label htmlFor="basket-title">Title *</Label>
                              <Input
                                id="basket-title"
                                placeholder="Enter basket title"
                                value={basketForm.title}
                                onChange={(e) => setBasketForm({ ...basketForm, title: e.target.value })}
                              />
                            </div>
                            
                            <div className="grid gap-2">
                              <Label htmlFor="basket-description">Description</Label>
                              <Textarea
                                id="basket-description"
                                placeholder="Describe this basket's purpose (optional)"
                                value={basketForm.description}
                                onChange={(e) => setBasketForm({ ...basketForm, description: e.target.value })}
                              />
                            </div>
                          </div>
                          
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsBasketDialogOpen(false)}>
                              Cancel
                            </Button>
                            <Button onClick={handleCreateBasket}>
                              Create Basket
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {baskets.length === 0 ? (
                      <div className="text-center py-12">
                        <ShoppingBasket className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">No baskets yet</h3>
                        <p className="text-muted-foreground mb-4">Create your first question basket to get started</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Basket Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Questions Count</TableHead>
                            <TableHead>Last Updated</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {baskets.map((basket) => (
                            <TableRow key={basket.id}>
                              <TableCell className="font-medium">
                                <div className="flex items-center gap-2">
                                  <ShoppingBasket className="h-4 w-4 text-primary" />
                                  {basket.title}
                                </div>
                              </TableCell>
                              <TableCell className="max-w-md truncate">
                                {basket.description}
                              </TableCell>
                              <TableCell>
                                <Badge variant="secondary">{basket.questionCount} questions</Badge>
                              </TableCell>
                              <TableCell className="text-muted-foreground">
                                {basket.lastUpdated}
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                  <Button variant="ghost" size="sm">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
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
  );
};

export default QCM;
