import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  ChevronLeft, ChevronRight, Search, Filter, GripVertical, Eye, Trash2, 
  Plus, FileUp, Copy, CheckCircle, AlertCircle, Save, Send, X
} from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

interface Question {
  id: number;
  text: string;
  domain: string;
  difficulty: string;
  language: string;
  choices: string[];
  correctAnswer: number;
}

const TestBuilder = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const testTypeParam = searchParams.get("type"); // 'standard' or 'recruitment'
  const isRecruitmentTest = testTypeParam === "recruitment";
  
  const [currentStep, setCurrentStep] = useState(1);
  const [previewQuestion, setPreviewQuestion] = useState<Question | null>(null);

  // Step 1 - Basic Info
  const [testName, setTestName] = useState("");
  const [description, setDescription] = useState("");

  // Step 2 - Questions
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    domains: [] as string[],
    difficulties: [] as string[],
    languages: [] as string[],
    skills: [] as string[],
    baskets: [] as string[]
  });

  // Step 4 - Parameters
  const [duration, setDuration] = useState(60);
  const [showScoreImmediately, setShowScoreImmediately] = useState(true);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);
  const [randomizeQuestions, setRandomizeQuestions] = useState(false);
  const [randomizeChoices, setRandomizeChoices] = useState(true);
  const [passingScore, setPassingScore] = useState([70]);
  const [belowPassingMessage, setBelowPassingMessage] = useState("");
  const [abovePassingMessage, setAbovePassingMessage] = useState("");
  
  // Certificate Settings
  const [generateCertificate, setGenerateCertificate] = useState(false);
  const [certificateTemplate, setCertificateTemplate] = useState("");

  // Mock certificate templates from Master Data
  const certificateTemplates = [
    { id: "1", title: "Professional Certification (EN)", language: "EN" },
    { id: "2", title: "Academic Achievement (EN)", language: "EN" },
    { id: "3", title: "Certification Professionnelle (FR)", language: "FR" },
    { id: "4", title: "شهادة احترافية (AR)", language: "AR" },
  ];

  // Anti-Fraud (Recruitment Tests Only)
  const [lockIP, setLockIP] = useState(false);
  const [lockDevice, setLockDevice] = useState(false);
  const [maxSessionsPerUser, setMaxSessionsPerUser] = useState(1);
  const [retakeLimit, setRetakeLimit] = useState(false);
  const [retakeLimitCount, setRetakeLimitCount] = useState(3);

  const availableQuestions: Question[] = [
    { id: 1, text: "What is a closure in JavaScript?", domain: "JavaScript", difficulty: "Medium", language: "EN", choices: ["A function", "A variable", "A way to preserve scope", "An object"], correctAnswer: 2 },
    { id: 2, text: "Explain React hooks", domain: "React", difficulty: "Hard", language: "EN", choices: ["Class methods", "Functional features", "State management", "Props system"], correctAnswer: 1 },
    { id: 3, text: "What is TypeScript?", domain: "TypeScript", difficulty: "Easy", language: "EN", choices: ["A JavaScript library", "A superset of JavaScript", "A framework", "A database"], correctAnswer: 1 },
    { id: 4, text: "How does async/await work?", domain: "JavaScript", difficulty: "Medium", language: "EN", choices: ["Synchronous code", "Promise wrapper", "Callback function", "Event loop"], correctAnswer: 1 },
    { id: 5, text: "What is JSX?", domain: "React", difficulty: "Easy", language: "EN", choices: ["JavaScript XML", "JSON extension", "Java Syntax", "JavaScript Express"], correctAnswer: 0 },
  ];

  const steps = [
    { number: 1, title: "Basic Info", description: "Test details" },
    { number: 2, title: "Select Questions", description: "Choose questions" },
    { number: 3, title: "Organize", description: "Order & preview" },
    { number: 4, title: "Parameters", description: "Test settings" },
    { number: 5, title: "Review & Publish", description: "Final review" },
  ];

  const filteredQuestions = availableQuestions.filter(
    q => {
      const matchesSearch = !selectedQuestions.find(sq => sq.id === q.id) &&
        q.text.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDomain = filters.domains.length === 0 || filters.domains.includes(q.domain);
      const matchesDifficulty = filters.difficulties.length === 0 || filters.difficulties.includes(q.difficulty);
      const matchesLanguage = filters.languages.length === 0 || filters.languages.includes(q.language);
      
      return matchesSearch && matchesDomain && matchesDifficulty && matchesLanguage;
    }
  );

  const activeFiltersCount = 
    filters.domains.length + 
    filters.difficulties.length + 
    filters.languages.length + 
    filters.skills.length + 
    filters.baskets.length;

  const clearAllFilters = () => {
    setFilters({
      domains: [],
      difficulties: [],
      languages: [],
      skills: [],
      baskets: []
    });
  };

  const removeFilter = (category: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].filter(v => v !== value)
    }));
  };

  const addQuestion = (question: Question) => {
    setSelectedQuestions([...selectedQuestions, question]);
  };

  const removeQuestion = (id: number) => {
    setSelectedQuestions(selectedQuestions.filter(q => q.id !== id));
  };

  const handlePublish = () => {
    toast({
      title: "Test published successfully",
      description: `"${testName}" is now available for sessions`,
    });
    navigate("/tests");
  };

  const handleSaveParameters = () => {
    toast({
      title: "Test parameters updated successfully",
      description: "All settings have been saved",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-500/10 text-green-700";
      case "Medium": return "bg-yellow-500/10 text-yellow-700";
      case "Hard": return "bg-red-500/10 text-red-700";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/tests">Test Management</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Test Builder</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Test Builder</h1>
                <p className="text-muted-foreground mt-1">Create a new test in {steps.length} simple steps</p>
              </div>
              <Button variant="outline" onClick={() => navigate("/tests")}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Tests
              </Button>
            </div>

            {/* Progress Steps */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  {steps.map((step, idx) => (
                    <div key={step.number} className="flex items-center flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                          currentStep >= step.number 
                            ? "bg-primary text-primary-foreground" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {currentStep > step.number ? <CheckCircle className="h-5 w-5" /> : step.number}
                        </div>
                        <div className="text-center mt-2">
                          <div className={`text-sm font-medium ${currentStep >= step.number ? "text-foreground" : "text-muted-foreground"}`}>
                            {step.title}
                          </div>
                          <div className="text-xs text-muted-foreground">{step.description}</div>
                        </div>
                      </div>
                      {idx < steps.length - 1 && (
                        <div className={`h-0.5 flex-1 mx-2 transition-colors ${
                          currentStep > step.number ? "bg-primary" : "bg-muted"
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
                <Progress value={(currentStep / steps.length) * 100} className="h-2" />
              </CardContent>
            </Card>

            {/* Step Content */}
            <Card>
              <CardHeader>
                <CardTitle>Step {currentStep}: {steps[currentStep - 1].title}</CardTitle>
                <CardDescription>{steps[currentStep - 1].description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Step 1: Basic Info */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="testName">Test Name *</Label>
                        <Input
                          id="testName"
                          placeholder="e.g., Java Certification Q4"
                          value={testName}
                          onChange={(e) => setTestName(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Describe the purpose and content of this test..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          rows={4}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Select Questions */}
                {currentStep === 2 && (
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Available Questions */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Available Questions</h3>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <FileUp className="h-4 w-4 mr-2" />
                            Import Excel
                          </Button>
                          <Button variant="outline" size="sm">
                            <Copy className="h-4 w-4 mr-2" />
                            Clone Test
                          </Button>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search questions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <Sheet open={showFilters} onOpenChange={setShowFilters}>
                          <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="relative">
                              <Filter className="h-4 w-4" />
                              {activeFiltersCount > 0 && (
                                <Badge 
                                  variant="destructive" 
                                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-[10px]"
                                >
                                  {activeFiltersCount}
                                </Badge>
                              )}
                            </Button>
                          </SheetTrigger>
                          <SheetContent>
                            <SheetHeader>
                              <SheetTitle>Filter Questions</SheetTitle>
                              <SheetDescription>
                                Apply multiple filters to find the right questions
                              </SheetDescription>
                            </SheetHeader>

                            <div className="mt-6 space-y-6">
                              {/* Domains */}
                              <div className="space-y-3">
                                <Label className="font-semibold">Domains</Label>
                                <div className="space-y-2">
                                  {["JavaScript", "React", "TypeScript", "Python", "Java"].map((domain) => (
                                    <div key={domain} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={`domain-${domain}`}
                                        checked={filters.domains.includes(domain)}
                                        onCheckedChange={(checked) => {
                                          setFilters(prev => ({
                                            ...prev,
                                            domains: checked
                                              ? [...prev.domains, domain]
                                              : prev.domains.filter(d => d !== domain)
                                          }));
                                        }}
                                      />
                                      <label
                                        htmlFor={`domain-${domain}`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                      >
                                        {domain}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <Separator />

                              {/* Difficulty */}
                              <div className="space-y-3">
                                <Label className="font-semibold">Difficulty</Label>
                                <div className="space-y-2">
                                  {["Easy", "Medium", "Hard"].map((difficulty) => (
                                    <div key={difficulty} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={`difficulty-${difficulty}`}
                                        checked={filters.difficulties.includes(difficulty)}
                                        onCheckedChange={(checked) => {
                                          setFilters(prev => ({
                                            ...prev,
                                            difficulties: checked
                                              ? [...prev.difficulties, difficulty]
                                              : prev.difficulties.filter(d => d !== difficulty)
                                          }));
                                        }}
                                      />
                                      <label
                                        htmlFor={`difficulty-${difficulty}`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                      >
                                        {difficulty}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <Separator />

                              {/* Language */}
                              <div className="space-y-3">
                                <Label className="font-semibold">Language</Label>
                                <div className="space-y-2">
                                  {["EN", "FR", "AR"].map((language) => (
                                    <div key={language} className="flex items-center space-x-2">
                                      <Checkbox
                                        id={`language-${language}`}
                                        checked={filters.languages.includes(language)}
                                        onCheckedChange={(checked) => {
                                          setFilters(prev => ({
                                            ...prev,
                                            languages: checked
                                              ? [...prev.languages, language]
                                              : prev.languages.filter(l => l !== language)
                                          }));
                                        }}
                                      />
                                      <label
                                        htmlFor={`language-${language}`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                      >
                                        {language}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <Separator />

                              <div className="flex gap-2">
                                <Button 
                                  variant="outline" 
                                  onClick={clearAllFilters}
                                  className="flex-1"
                                >
                                  Clear All
                                </Button>
                                <Button 
                                  onClick={() => setShowFilters(false)}
                                  className="flex-1"
                                >
                                  Apply Filters
                                </Button>
                              </div>
                            </div>
                          </SheetContent>
                        </Sheet>
                      </div>

                      {/* Active Filters Display */}
                      {activeFiltersCount > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {filters.domains.map(domain => (
                            <Badge key={domain} variant="secondary" className="gap-1">
                              Domain: {domain}
                              <X 
                                className="h-3 w-3 cursor-pointer" 
                                onClick={() => removeFilter('domains', domain)}
                              />
                            </Badge>
                          ))}
                          {filters.difficulties.map(diff => (
                            <Badge key={diff} variant="secondary" className="gap-1">
                              Difficulty: {diff}
                              <X 
                                className="h-3 w-3 cursor-pointer" 
                                onClick={() => removeFilter('difficulties', diff)}
                              />
                            </Badge>
                          ))}
                          {filters.languages.map(lang => (
                            <Badge key={lang} variant="secondary" className="gap-1">
                              Language: {lang}
                              <X 
                                className="h-3 w-3 cursor-pointer" 
                                onClick={() => removeFilter('languages', lang)}
                              />
                            </Badge>
                          ))}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={clearAllFilters}
                            className="h-6 px-2 text-xs"
                          >
                            Clear all
                          </Button>
                        </div>
                      )}

                      <div className="border rounded-lg p-4 space-y-3 max-h-[500px] overflow-y-auto">
                        {filteredQuestions.length === 0 ? (
                          <div className="text-center py-8 text-muted-foreground">
                            <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <p>No questions match your filters</p>
                            <Button 
                              variant="link" 
                              onClick={clearAllFilters}
                              className="mt-2"
                            >
                              Clear filters
                            </Button>
                          </div>
                        ) : (
                          filteredQuestions.map((question) => (
                            <Card key={question.id} className="hover:shadow-md transition-shadow">
                              <CardContent className="p-4">
                                <div className="flex justify-between items-start gap-4">
                                  <div className="flex-1 space-y-2">
                                    <p className="font-medium text-sm">{question.text}</p>
                                    <div className="flex gap-2 flex-wrap">
                                      <Badge variant="outline" className="text-xs">{question.domain}</Badge>
                                      <Badge className={`text-xs ${getDifficultyColor(question.difficulty)}`}>
                                        {question.difficulty}
                                      </Badge>
                                      <Badge variant="secondary" className="text-xs">{question.language}</Badge>
                                    </div>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setPreviewQuestion(question)}
                                    >
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => addQuestion(question)}
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Selected Questions */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Selected Questions ({selectedQuestions.length})</h3>
                        {selectedQuestions.length > 0 && (
                          <Button variant="ghost" size="sm" onClick={() => setSelectedQuestions([])}>
                            Clear All
                          </Button>
                        )}
                      </div>

                      <div className="border rounded-lg p-4 space-y-3 max-h-[500px] overflow-y-auto">
                        {selectedQuestions.length === 0 ? (
                          <div className="text-center py-12 text-muted-foreground">
                            <AlertCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>No questions selected yet</p>
                            <p className="text-sm">Add questions from the left panel</p>
                          </div>
                        ) : (
                          selectedQuestions.map((question, index) => (
                            <Card key={question.id}>
                              <CardContent className="p-4">
                                <div className="flex items-start gap-3">
                                  <div className="flex items-center gap-2">
                                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
                                      {index + 1}
                                    </div>
                                  </div>
                                  <div className="flex-1">
                                    <p className="font-medium text-sm">{question.text}</p>
                                    <div className="flex gap-2 mt-2">
                                      <Badge variant="outline" className="text-xs">{question.domain}</Badge>
                                      <Badge className={`text-xs ${getDifficultyColor(question.difficulty)}`}>
                                        {question.difficulty}
                                      </Badge>
                                    </div>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setPreviewQuestion(question)}
                                    >
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeQuestion(question.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Organize */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">Question Order</h3>
                        <p className="text-sm text-muted-foreground">Drag to reorder questions</p>
                      </div>
                      <Badge variant="secondary">{selectedQuestions.length} questions</Badge>
                    </div>

                    <div className="space-y-3">
                      {selectedQuestions.map((question, index) => (
                        <Card key={question.id} className="hover:shadow-md transition-shadow cursor-move">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <GripVertical className="h-5 w-5 text-muted-foreground mt-1" />
                              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <p className="font-medium">{question.text}</p>
                                <div className="flex gap-2 mt-2">
                                  <Badge variant="outline" className="text-xs">{question.domain}</Badge>
                                  <Badge className={`text-xs ${getDifficultyColor(question.difficulty)}`}>
                                    {question.difficulty}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">{question.language}</Badge>
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPreviewQuestion(question)}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                Preview
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Parameters */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="duration">Test Duration (in minutes) *</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            id="duration"
                            type="number"
                            min={1}
                            max={480}
                            value={duration}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (val >= 1 && val <= 480) setDuration(val);
                            }}
                            className="flex-1"
                          />
                          <span className="text-sm text-muted-foreground">min</span>
                        </div>
                        <p className="text-xs text-muted-foreground">Enter a value between 1 and 480 minutes</p>
                      </div>

                      <div className="space-y-2">
                        <Label>Passing Score (%)</Label>
                        <div className="flex items-center gap-4">
                          <Slider
                            value={passingScore}
                            onValueChange={setPassingScore}
                            min={0}
                            max={100}
                            step={5}
                            className="flex-1"
                          />
                          <div className="w-16 text-center font-semibold">{passingScore[0]}%</div>
                        </div>
                      </div>
                    </div>

                    {/* Result Messages */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Result Messages</h3>
                      <p className="text-sm text-muted-foreground">Custom messages displayed based on test results</p>
                      
                      <div className="space-y-2">
                        <Label htmlFor="belowMessage">Message if Below Passing Score (optional)</Label>
                        <Textarea
                          id="belowMessage"
                          placeholder="e.g., Thank you for taking the test. Unfortunately, you did not meet the passing criteria this time..."
                          value={belowPassingMessage}
                          onChange={(e) => {
                            if (e.target.value.length <= 500) setBelowPassingMessage(e.target.value);
                          }}
                          rows={3}
                          maxLength={500}
                        />
                        <p className="text-xs text-muted-foreground text-right">
                          {belowPassingMessage.length}/500 characters
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="aboveMessage">Message if Above or Equal to Passing Score (optional)</Label>
                        <Textarea
                          id="aboveMessage"
                          placeholder="e.g., Congratulations! You have successfully passed the test..."
                          value={abovePassingMessage}
                          onChange={(e) => {
                            if (e.target.value.length <= 500) setAbovePassingMessage(e.target.value);
                          }}
                          rows={3}
                          maxLength={500}
                        />
                        <p className="text-xs text-muted-foreground text-right">
                          {abovePassingMessage.length}/500 characters
                        </p>
                      </div>
                    </div>

                    {/* Certificate Settings - Standard Tests Only */}
                    {!isRecruitmentTest && (
                      <>
                        <Separator />
                        <div className="space-y-4">
                          <div>
                            <h3 className="font-semibold">Certificate Settings</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              Configure certificate generation for successful participants
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Generate Certificate</Label>
                              <p className="text-sm text-muted-foreground">
                                Issue certificates to participants who pass this test
                              </p>
                            </div>
                            <Switch checked={generateCertificate} onCheckedChange={setGenerateCertificate} />
                          </div>

                          {generateCertificate && (
                            <div className="space-y-2 ml-6">
                              <Label htmlFor="certificateTemplate">Certificate Template *</Label>
                              {certificateTemplates.length > 0 ? (
                                <Select value={certificateTemplate} onValueChange={setCertificateTemplate}>
                                  <SelectTrigger id="certificateTemplate">
                                    <SelectValue placeholder="Select a certificate template" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {certificateTemplates.map((template) => (
                                      <SelectItem key={template.id} value={template.id}>
                                        {template.title}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              ) : (
                                <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/50">
                                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                  <p className="text-sm text-muted-foreground">
                                    Please create a certificate template in Master Data first.
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        <Separator />
                      </>
                    )}

                    <div className="space-y-4">
                      <h3 className="font-semibold">Display Settings</h3>
                      
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Show Score Immediately</Label>
                          <p className="text-sm text-muted-foreground">Display score right after test completion</p>
                        </div>
                        <Switch checked={showScoreImmediately} onCheckedChange={setShowScoreImmediately} />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Show Correct Answers</Label>
                          <p className="text-sm text-muted-foreground">Reveal correct answers in results</p>
                        </div>
                        <Switch checked={showCorrectAnswers} onCheckedChange={setShowCorrectAnswers} />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="font-semibold">Randomization</h3>
                      
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Randomize Questions</Label>
                          <p className="text-sm text-muted-foreground">Shuffle question order for each participant</p>
                        </div>
                        <Switch checked={randomizeQuestions} onCheckedChange={setRandomizeQuestions} />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Randomize Choices</Label>
                          <p className="text-sm text-muted-foreground">Shuffle answer choices within questions</p>
                        </div>
                        <Switch checked={randomizeChoices} onCheckedChange={setRandomizeChoices} />
                      </div>
                    </div>

                    {/* Anti-Fraud Section - Recruitment Tests Only */}
                    {isRecruitmentTest && (
                      <>
                        <Separator />
                        <div className="space-y-4">
                          <div>
                            <h3 className="font-semibold">Anti-Fraud Controls</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              Additional security measures for recruitment tests
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Lock IP Address</Label>
                              <p className="text-sm text-muted-foreground">Prevent access from different IP addresses</p>
                            </div>
                            <Switch checked={lockIP} onCheckedChange={setLockIP} />
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Lock Device</Label>
                              <p className="text-sm text-muted-foreground">Restrict test to a single device</p>
                            </div>
                            <Switch checked={lockDevice} onCheckedChange={setLockDevice} />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="maxSessions">Max Sessions Per User</Label>
                            <Input
                              id="maxSessions"
                              type="number"
                              min={1}
                              max={10}
                              value={maxSessionsPerUser}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val >= 1 && val <= 10) setMaxSessionsPerUser(val);
                              }}
                            />
                            <p className="text-xs text-muted-foreground">
                              Maximum number of times a user can access this test
                            </p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label>Enable Retake Limit</Label>
                                <p className="text-sm text-muted-foreground">Limit the number of retakes allowed</p>
                              </div>
                              <Switch checked={retakeLimit} onCheckedChange={setRetakeLimit} />
                            </div>
                            
                            {retakeLimit && (
                              <div className="ml-6 mt-2">
                                <Label htmlFor="retakeCount">Number of Retakes</Label>
                                <Input
                                  id="retakeCount"
                                  type="number"
                                  min={1}
                                  max={5}
                                  value={retakeLimitCount}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value);
                                    if (val >= 1 && val <= 5) setRetakeLimitCount(val);
                                  }}
                                  className="mt-1"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Step 5: Review & Publish */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle>Test Summary</CardTitle>
                        <CardDescription>Review all details before publishing</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-2">Basic Information</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Test Name:</span>
                                <span className="font-medium">{testName || "Not set"}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Description:</span>
                                <span className="font-medium text-right max-w-xs truncate">
                                  {description || "Not set"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Test Configuration</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Questions:</span>
                                <span className="font-medium">{selectedQuestions.length}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Duration:</span>
                                <span className="font-medium">{duration} minutes</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Passing Score:</span>
                                <span className="font-medium">{passingScore[0]}%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h4 className="font-semibold mb-2">Active Settings</h4>
                          <div className="grid md:grid-cols-2 gap-2 text-sm">
                            {generateCertificate && <Badge variant="secondary">Certificate Enabled</Badge>}
                            {showScoreImmediately && <Badge variant="secondary">Show Score Immediately</Badge>}
                            {showCorrectAnswers && <Badge variant="secondary">Show Correct Answers</Badge>}
                            {randomizeQuestions && <Badge variant="secondary">Randomize Questions</Badge>}
                            {randomizeChoices && <Badge variant="secondary">Randomize Choices</Badge>}
                            {isRecruitmentTest && lockIP && <Badge variant="secondary">IP Lock Enabled</Badge>}
                            {isRecruitmentTest && lockDevice && <Badge variant="secondary">Device Lock Enabled</Badge>}
                            {isRecruitmentTest && retakeLimit && <Badge variant="secondary">Retake Limit: {retakeLimitCount}</Badge>}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Questions Overview</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedQuestions.slice(0, 3).map((question, index) => (
                            <div key={question.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                                {index + 1}
                              </div>
                              <p className="text-sm flex-1">{question.text}</p>
                              <Badge className={getDifficultyColor(question.difficulty)}>{question.difficulty}</Badge>
                            </div>
                          ))}
                          {selectedQuestions.length > 3 && (
                            <p className="text-sm text-muted-foreground text-center pt-2">
                              And {selectedQuestions.length - 3} more questions...
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex justify-center gap-3">
                      <Button variant="outline" size="lg">
                        <Eye className="mr-2 h-4 w-4" />
                        Preview Test
                      </Button>
                      <Button variant="outline" size="lg">
                        <Save className="mr-2 h-4 w-4" />
                        Save as Draft
                      </Button>
                      <Button size="lg" onClick={handlePublish}>
                        <Send className="mr-2 h-4 w-4" />
                        Publish Test
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              
              {currentStep < steps.length && (
                <Button
                  onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                  disabled={currentStep === 1 && !testName}
                >
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Preview Question Dialog */}
      <Dialog open={!!previewQuestion} onOpenChange={() => setPreviewQuestion(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Question Preview</DialogTitle>
            <DialogDescription>Review question details and answer choices</DialogDescription>
          </DialogHeader>
          
          {previewQuestion && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="font-medium mb-4">{previewQuestion.text}</p>
                
                <div className="space-y-2">
                  {previewQuestion.choices.map((choice, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border transition-colors ${
                        index === previewQuestion.correctAnswer
                          ? "bg-green-500/10 border-green-500/50"
                          : "bg-background"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-sm flex items-center justify-center">
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="flex-1">{choice}</span>
                        {index === previewQuestion.correctAnswer && (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Badge variant="outline">{previewQuestion.domain}</Badge>
                <Badge className={getDifficultyColor(previewQuestion.difficulty)}>
                  {previewQuestion.difficulty}
                </Badge>
                <Badge variant="secondary">{previewQuestion.language}</Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TestBuilder;
