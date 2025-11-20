import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { createSession } from "@/services/api/sessionService";
import { 
  ChevronLeft, Search, GripVertical, Trash2, Plus, Clock, 
  Users, Calendar, Lock, Shield, Mail, Bell, Save, Send,
  FileText, Filter, AlertCircle
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

interface Test {
  id: number;
  name: string;
  type: string;
  duration: number;
  questions: number;
  weight: number;
}

const SessionBuilder = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const sessionTypeParam = searchParams.get("type"); // 'standard' or 'recruitment'
  const isRecruitmentSession = sessionTypeParam === "recruitment";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTests, setSelectedTests] = useState<Test[]>([]);
  
  // Session Info
  const [sessionName, setSessionName] = useState("");
  const [sessionDescription, setSessionDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [permanentSession, setPermanentSession] = useState(false);
  const [timezone, setTimezone] = useState("UTC+1");
  const [mode, setMode] = useState("public");
  const [maxParticipants, setMaxParticipants] = useState("");
  const [selectedRegistered, setSelectedRegistered] = useState<string[]>([]);
  
  // Guest Fields Configuration (for Public sessions)
  const [guestFirstName, setGuestFirstName] = useState(true);
  const [guestLastName, setGuestLastName] = useState(true);
  const [guestEmail, setGuestEmail] = useState(true);
  const [guestGender, setGuestGender] = useState(false);
  const [guestDOB, setGuestDOB] = useState(false);
  const [guestAddress, setGuestAddress] = useState(false);
  const [guestFreeText, setGuestFreeText] = useState(false);

  // Result & Feedback Settings
  const [generateCertificate, setGenerateCertificate] = useState(false);
  const [certificateTemplate, setCertificateTemplate] = useState("");
  const [showScoreImmediately, setShowScoreImmediately] = useState(true);
  const [showCorrectAnswers, setShowCorrectAnswers] = useState(false);
  const [showDetailedStatistics, setShowDetailedStatistics] = useState(false);
  const [randomizeQuestions, setRandomizeQuestions] = useState(false);
  const [randomizeChoices, setRandomizeChoices] = useState(false);

  // Mock certificate templates from Master Data
  const certificateTemplates = [
    { id: "1", title: "Professional Certification (EN)", language: "EN" },
    { id: "2", title: "Academic Achievement (EN)", language: "EN" },
    { id: "3", title: "Certification Professionnelle (FR)", language: "FR" },
    { id: "4", title: "شهادة احترافية (AR)", language: "AR" },
  ];

  // Anti-Fraud
  const [lockIP, setLockIP] = useState(false);
  const [lockDevice, setLockDevice] = useState(false);
  const [maxSessionsPerUser, setMaxSessionsPerUser] = useState("1");
  const [proctoring, setProctoring] = useState(false);

  // Notifications
  const [invitationEmail, setInvitationEmail] = useState(true);
  const [reminderEmail, setReminderEmail] = useState(true);
  const [resultEmail, setResultEmail] = useState(true);
  const [supervisorAlerts, setSupervisorAlerts] = useState(true);

  const availableTests: Test[] = [
    { id: 1, name: "JavaScript Fundamentals", type: "Certification", duration: 60, questions: 25, weight: 100 },
    { id: 2, name: "React Advanced Concepts", type: "Assessment", duration: 90, questions: 30, weight: 100 },
    { id: 3, name: "TypeScript Essentials", type: "Quiz", duration: 45, questions: 20, weight: 100 },
    { id: 4, name: "Node.js Backend Development", type: "Certification", duration: 75, questions: 28, weight: 100 },
    { id: 5, name: "Database Design", type: "Assessment", duration: 60, questions: 22, weight: 100 },
  ];

  const filteredTests = availableTests.filter(
    t => !selectedTests.find(st => st.id === t.id) &&
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleTest = (test: Test) => {
    if (selectedTests.find(t => t.id === test.id)) {
      setSelectedTests(selectedTests.filter(t => t.id !== test.id));
    } else {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const removeTest = (id: number) => {
    setSelectedTests(selectedTests.filter(t => t.id !== id));
  };

  const updateTestWeight = (id: number, weight: number) => {
    setSelectedTests(selectedTests.map(t => 
      t.id === id ? { ...t, weight } : t
    ));
  };

  const totalDuration = selectedTests.reduce((sum, test) => sum + test.duration, 0);

  const handleSaveDraft = async () => {
    if (!sessionName.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a session name",
        variant: "destructive",
      });
      return;
    }

    if (selectedTests.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please select at least one test for the session",
        variant: "destructive",
      });
      return;
    }

    try {
      // Prepare session data with draft status
      const sessionData = {
        name: sessionName,
        description: sessionDescription,
        type: isRecruitmentSession ? "recruitment" : "standard",
        status: "draft", // This will be normalized to valid DB status
        startDate: startDate && startTime ? `${startDate}T${startTime}` : null,
        endDate: permanentSession || !endDate || !endTime ? null : `${endDate}T${endTime}`,
        permanentSession,
        timezone,
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : 1,
        mode,
        selectedRegisteredUsers: mode === "private" ? selectedRegistered : [],
        // Test configuration
        tests: selectedTests.map(test => ({
          id: test.id,
          weight: test.weight
        })),
        totalDuration,
        totalQuestions: selectedTests.reduce((sum, t) => sum + t.questions, 0),
        // Guest fields configuration
        guestFields: {
          firstName: guestFirstName,
          lastName: guestLastName,
          email: guestEmail,
          gender: guestGender,
          dateOfBirth: guestDOB,
          address: guestAddress,
          freeText: guestFreeText
        },
        // Result and feedback settings
        resultSettings: {
          generateCertificate: !isRecruitmentSession && generateCertificate,
          certificateTemplate: !isRecruitmentSession && generateCertificate ? certificateTemplate : null,
          showScoreImmediately,
          showCorrectAnswers,
          showDetailedStatistics,
          randomizeQuestions,
          randomizeChoices
        },
        // Anti-fraud settings for recruitment sessions
        antifraudSettings: isRecruitmentSession ? {
          lockIP,
          lockDevice,
          maxSessionsPerUser: parseInt(maxSessionsPerUser),
          proctoring
        } : {},
        // Notification settings
        notifications: {
          invitationEmail,
          reminderEmail,
          resultEmail,
          supervisorAlerts
        }
      };

      console.log('Saving session draft with data:', sessionData);
      const createdSession = await createSession(sessionData);
      
      if (createdSession) {
        toast({
          title: "Session draft saved successfully",
          description: `"${sessionName}" has been saved as a draft`,
        });
        
        // Navigate back to appropriate session management page
        if (isRecruitmentSession) {
          navigate("/client/tests/recruitment/sessions");
        } else {
          navigate("/client/tests/standard/sessions");
        }
      } else {
        toast({
          title: "Error saving session draft",
          description: "Failed to save session draft to database",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error saving session draft:', error);
      toast({
        title: "Error saving session draft",
        description: error instanceof Error ? error.message : "An unexpected error occurred",
        variant: "destructive"
      });
    }
  };

  const handlePublish = async () => {
    // Validate maximum participants
    if (!maxParticipants || parseInt(maxParticipants) <= 0) {
      toast({
        title: "Validation Error",
        description: "Maximum participants must be greater than 0",
        variant: "destructive",
      });
      return;
    }

    // Validate selected tests
    if (selectedTests.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please select at least one test for the session",
        variant: "destructive",
      });
      return;
    }

    // Validate end date/time if not permanent
    if (!permanentSession && (!endDate || !endTime)) {
      toast({
        title: "Validation Error",
        description: "End date and time are required for non-permanent sessions",
        variant: "destructive",
      });
      return;
    }

    // Validate end time is after start time
    if (!permanentSession && startDate && startTime && endDate && endTime) {
      const start = new Date(`${startDate}T${startTime}`);
      const end = new Date(`${endDate}T${endTime}`);
      if (end <= start) {
        toast({
          title: "Validation Error",
          description: "End date and time must be after start date and time",
          variant: "destructive",
        });
        return;
      }
    }

    // Validate Private mode has registered users selected
    if (mode === "private" && selectedRegistered.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please select at least one registered user for private sessions",
        variant: "destructive",
      });
      return;
    }

    // Validate selected users don't exceed maximum
    if (mode === "private" && selectedRegistered.length > parseInt(maxParticipants)) {
      toast({
        title: "Validation Error",
        description: `Selected users (${selectedRegistered.length}) exceed maximum participants (${maxParticipants})`,
        variant: "destructive",
      });
      return;
    }

    try {
      // Prepare session data
      const sessionData = {
        name: sessionName,
        description: sessionDescription,
        type: isRecruitmentSession ? "recruitment" : "standard",
        status: "active", // This will be normalized to valid DB status
        startDate: `${startDate}T${startTime}`,
        endDate: permanentSession ? null : `${endDate}T${endTime}`,
        permanentSession,
        timezone,
        maxParticipants: parseInt(maxParticipants),
        mode,
        selectedRegisteredUsers: mode === "private" ? selectedRegistered : [],
        // Test configuration
        tests: selectedTests.map(test => ({
          id: test.id,
          weight: test.weight
        })),
        totalDuration,
        totalQuestions: selectedTests.reduce((sum, t) => sum + t.questions, 0),
        // Guest fields configuration
        guestFields: {
          firstName: guestFirstName,
          lastName: guestLastName,
          email: guestEmail,
          gender: guestGender,
          dateOfBirth: guestDOB,
          address: guestAddress,
          freeText: guestFreeText
        },
        // Result and feedback settings
        resultSettings: {
          generateCertificate: !isRecruitmentSession && generateCertificate,
          certificateTemplate: !isRecruitmentSession && generateCertificate ? certificateTemplate : null,
          showScoreImmediately,
          showCorrectAnswers,
          showDetailedStatistics,
          randomizeQuestions,
          randomizeChoices
        },
        // Anti-fraud settings for recruitment sessions
        antifraudSettings: isRecruitmentSession ? {
          lockIP,
          lockDevice,
          maxSessionsPerUser: parseInt(maxSessionsPerUser),
          proctoring
        } : {},
        // Notification settings
        notifications: {
          invitationEmail,
          reminderEmail,
          resultEmail,
          supervisorAlerts
        }
      };

      console.log('Creating session with data:', sessionData);
      const createdSession = await createSession(sessionData);
      
      if (createdSession) {
        const message = permanentSession 
          ? "Permanent session active — no expiration date." 
          : `"${sessionName}" has been scheduled`;

        toast({
          title: "Session created successfully",
          description: message,
        });
        
        // Navigate back to appropriate session management page
        if (isRecruitmentSession) {
          navigate("/client/tests/recruitment/sessions");
        } else {
          navigate("/client/tests/standard/sessions");
        }
      } else {
        toast({
          title: "Error creating session",
          description: "Failed to save session to database",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error creating session:', error);
      toast({
        title: "Error creating session",
        description: error instanceof Error ? error.message : "An unexpected error occurred",
        variant: "destructive"
      });
    }
  };

  return (
    <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/client/dashboard">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href={isRecruitmentSession ? "/client/tests/recruitment/sessions" : "/client/tests/standard/sessions"}>
                    {isRecruitmentSession ? "Recruitment" : "Standard"} Sessions
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Session Builder</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Session Builder</h1>
                <p className="text-muted-foreground mt-1">Create a multi-test session group</p>
              </div>
              <Button variant="outline" onClick={() => navigate(isRecruitmentSession ? "/client/tests/recruitment/sessions" : "/client/tests/standard/sessions")}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Sessions
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left Panel: Test Selection */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Tests</CardTitle>
                    <CardDescription>Select tests to include in this session</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search tests..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-2 max-h-[600px] overflow-y-auto">
                      {filteredTests.map((test) => (
                        <Card 
                          key={test.id}
                          className="hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => toggleTest(test)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Checkbox
                                checked={selectedTests.some(t => t.id === test.id)}
                                onCheckedChange={() => toggleTest(test)}
                                onClick={(e) => e.stopPropagation()}
                              />
                              <div className="flex-1">
                                <div className="font-medium">{test.name}</div>
                                <div className="flex gap-2 mt-2 flex-wrap">
                                  <Badge variant="outline" className="text-xs">{test.type}</Badge>
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    {test.duration}m
                                  </div>
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <FileText className="h-3 w-3" />
                                    {test.questions} questions
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Panel: Session Configuration */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Selected Tests</CardTitle>
                        <CardDescription>{selectedTests.length} tests selected</CardDescription>
                      </div>
                      {selectedTests.length > 0 && (
                        <Badge variant="secondary">
                          <Clock className="h-3 w-3 mr-1" />
                          {totalDuration}m total
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-[300px] overflow-y-auto">
                      {selectedTests.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                          <p>No tests selected</p>
                          <p className="text-sm">Choose tests from the left panel</p>
                        </div>
                      ) : (
                        selectedTests.map((test, index) => (
                          <Card key={test.id}>
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <GripVertical className="h-5 w-5 text-muted-foreground cursor-move mt-1" />
                                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center">
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <div className="font-medium">{test.name}</div>
                                  <div className="flex gap-2 mt-2 items-center">
                                    <Badge variant="outline" className="text-xs">{test.type}</Badge>
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Clock className="h-3 w-3" />
                                      {test.duration}m
                                    </div>
                                    <div className="flex items-center gap-1 ml-auto">
                                      <Label className="text-xs">Weight:</Label>
                                      <Input
                                        type="number"
                                        value={test.weight}
                                        onChange={(e) => updateTestWeight(test.id, parseInt(e.target.value) || 0)}
                                        className="w-16 h-7 text-xs"
                                      />
                                      <span className="text-xs">%</span>
                                    </div>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeTest(test.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* General Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>General Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="sessionName">Session Name *</Label>
                      <Input
                        id="sessionName"
                        placeholder="e.g., Q4 2024 Development Assessment"
                        value={sessionName}
                        onChange={(e) => setSessionName(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Session details and instructions..."
                        value={sessionDescription}
                        onChange={(e) => setSessionDescription(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">Start Date *</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="startTime">Start Time *</Label>
                        <Input
                          id="startTime"
                          type="time"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div className="space-y-0.5">
                        <Label htmlFor="permanentSession" className="font-medium">Permanent Session</Label>
                        <p className="text-sm text-muted-foreground">
                          Permanent sessions remain open indefinitely until manually deactivated
                        </p>
                      </div>
                      <Switch 
                        id="permanentSession"
                        checked={permanentSession} 
                        onCheckedChange={setPermanentSession} 
                      />
                    </div>

                    {!permanentSession && (
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="endDate">End Date *</Label>
                          <Input
                            id="endDate"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            min={startDate}
                          />
                          <p className="text-xs text-muted-foreground">Sessions close automatically at the defined end time</p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="endTime">End Time *</Label>
                          <Input
                            id="endTime"
                            type="time"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Input
                        id="timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxParticipants">Maximum Participants Allowed *</Label>
                      <Input
                        id="maxParticipants"
                        type="number"
                        min="1"
                        placeholder="e.g., 50"
                        value={maxParticipants}
                        onChange={(e) => setMaxParticipants(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">Defines the maximum number of registered participants allowed in this session</p>
                    </div>

                    <div className="space-y-2">
                      <Label>Session Mode</Label>
                      <div className="flex gap-4">
                        <Button
                          variant={mode === "public" ? "default" : "outline"}
                          onClick={() => setMode("public")}
                          className="flex-1"
                        >
                          Public
                        </Button>
                        <Button
                          variant={mode === "private" ? "default" : "outline"}
                          onClick={() => setMode("private")}
                          className="flex-1"
                        >
                          Private
                        </Button>
                      </div>
                    </div>

                    {mode === "private" ? (
                      <div className="space-y-2">
                        <Label>Select Registered Users</Label>
                        <p className="text-sm text-muted-foreground mb-2">
                          Choose registered users from your workspace ({selectedRegistered.length} / {maxParticipants || 0} selected)
                        </p>
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Users className="h-3 w-3 mr-2" />
                              Filter by Group
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Users className="h-3 w-3 mr-2" />
                              Filter by Classroom
                            </Button>
                          </div>
                          <div className="p-4 border rounded-lg bg-muted/30 max-h-[200px] overflow-y-auto">
                            <p className="text-sm text-muted-foreground">Registered user selection interface would appear here</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 border rounded-lg bg-accent/10 border-accent/30">
                          <div className="flex gap-2 items-start">
                            <Users className="h-5 w-5 text-accent mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-medium">Public Session</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                This session is public. Anyone with the invitation link can participate.
                              </p>
                            </div>
                          </div>
                          <div className="mt-3">
                            <Label className="text-xs">Public Link</Label>
                            <Input 
                              readOnly 
                              value="https://lighttest.app/join/abc123xyz" 
                              className="mt-1 text-xs bg-background"
                            />
                          </div>
                        </div>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Guest Information Fields</CardTitle>
                            <CardDescription>Configure which fields guests must fill before starting the test</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">First Name (Nom) *</Label>
                                <p className="text-xs text-muted-foreground">Required for identification</p>
                              </div>
                              <Switch checked={guestFirstName} onCheckedChange={setGuestFirstName} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Last Name (Prénom) *</Label>
                                <p className="text-xs text-muted-foreground">Required for identification</p>
                              </div>
                              <Switch checked={guestLastName} onCheckedChange={setGuestLastName} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Email (Mail) *</Label>
                                <p className="text-xs text-muted-foreground">Used for result delivery</p>
                              </div>
                              <Switch checked={guestEmail} onCheckedChange={setGuestEmail} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Gender (Sexe)</Label>
                                <p className="text-xs text-muted-foreground">Optional demographic field</p>
                              </div>
                              <Switch checked={guestGender} onCheckedChange={setGuestGender} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Date of Birth</Label>
                                <p className="text-xs text-muted-foreground">Used for age analytics</p>
                              </div>
                              <Switch checked={guestDOB} onCheckedChange={setGuestDOB} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Address (Wilaya/Commune/Street)</Label>
                                <p className="text-xs text-muted-foreground">Used for geographic analytics</p>
                              </div>
                              <Switch checked={guestAddress} onCheckedChange={setGuestAddress} />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <Label className="font-medium">Free Text (Texte libre)</Label>
                                <p className="text-xs text-muted-foreground">Optional comment or note</p>
                              </div>
                              <Switch checked={guestFreeText} onCheckedChange={setGuestFreeText} />
                            </div>
                            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground">
                                <span className="font-medium">Privacy Notice:</span> Your data is used for evaluation purposes only.
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Result & Feedback Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Result & Feedback Settings</CardTitle>
                    <CardDescription>Configure how results are displayed and delivered to participants</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Certificate Settings - Standard Sessions Only */}
                    {!isRecruitmentSession && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">🎓 Certificate Settings</CardTitle>
                          <CardDescription>Configure certificate generation for successful participants</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label className="font-medium">Generate Certificate</Label>
                              <p className="text-sm text-muted-foreground">
                                Issue certificates to participants who pass this session
                              </p>
                            </div>
                            <Switch checked={generateCertificate} onCheckedChange={setGenerateCertificate} />
                          </div>

                          {generateCertificate && (
                            <>
                              <Separator />
                              <div className="space-y-2">
                                <Label htmlFor="certificateTemplate">Certificate Template *</Label>
                                {certificateTemplates.length > 0 ? (
                                  <select
                                    id="certificateTemplate"
                                    value={certificateTemplate}
                                    onChange={(e) => setCertificateTemplate(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                  >
                                    <option value="">Select a certificate template</option>
                                    {certificateTemplates.map((template) => (
                                      <option key={template.id} value={template.id}>
                                        {template.title}
                                      </option>
                                    ))}
                                  </select>
                                ) : (
                                  <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/50">
                                    <p className="text-sm text-muted-foreground">
                                      Please create a certificate template in Master Data first.
                                    </p>
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Display Settings */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">👁️ Display Settings</CardTitle>
                        <CardDescription>Configure what participants see after completing the test</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="font-medium">Show Score Immediately</Label>
                            <p className="text-sm text-muted-foreground">Display score right after test completion</p>
                          </div>
                          <Switch checked={showScoreImmediately} onCheckedChange={setShowScoreImmediately} />
                        </div>

                        <Separator />

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="font-medium">Show Correct Answers</Label>
                            <p className="text-sm text-muted-foreground">Reveal correct answers and explanations after completion</p>
                          </div>
                          <Switch checked={showCorrectAnswers} onCheckedChange={setShowCorrectAnswers} />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Result Statistics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">📊 Result Statistics</CardTitle>
                        <CardDescription>Configure detailed performance analytics display</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="font-medium">Show Detailed Statistics</Label>
                            <p className="text-sm text-muted-foreground">
                              Displays detailed performance analytics after completion (domain scores, averages, charts)
                            </p>
                          </div>
                          <Switch checked={showDetailedStatistics} onCheckedChange={setShowDetailedStatistics} />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Randomization */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">🔀 Randomization</CardTitle>
                        <CardDescription>Configure question and answer randomization</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="font-medium">Randomize Questions</Label>
                            <p className="text-sm text-muted-foreground">Shuffle question order for each participant</p>
                          </div>
                          <Switch checked={randomizeQuestions} onCheckedChange={setRandomizeQuestions} />
                        </div>

                        <Separator />

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="font-medium">Randomize Choices</Label>
                            <p className="text-sm text-muted-foreground">Shuffle answer choices within each question</p>
                          </div>
                          <Switch checked={randomizeChoices} onCheckedChange={setRandomizeChoices} />
                        </div>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>

                {/* Anti-Fraud Settings - Recruitment Sessions Only */}
                {isRecruitmentSession && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        <CardTitle>Anti-Fraud Settings</CardTitle>
                      </div>
                      <CardDescription>Additional security controls for recruitment sessions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="flex items-center gap-2">
                            <Lock className="h-4 w-4" />
                            Lock IP Address
                          </Label>
                          <p className="text-sm text-muted-foreground">Prevent IP switching during test</p>
                        </div>
                        <Switch checked={lockIP} onCheckedChange={setLockIP} />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="flex items-center gap-2">
                            <Lock className="h-4 w-4" />
                            Lock Device
                          </Label>
                          <p className="text-sm text-muted-foreground">Bind session to device fingerprint</p>
                        </div>
                        <Switch checked={lockDevice} onCheckedChange={setLockDevice} />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="maxSessions">Max Sessions Per User</Label>
                        <Input
                          id="maxSessions"
                          type="number"
                          value={maxSessionsPerUser}
                          onChange={(e) => setMaxSessionsPerUser(e.target.value)}
                          className="w-full"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Enable Proctoring
                          </Label>
                          <p className="text-sm text-muted-foreground">Camera and screen monitoring (coming soon)</p>
                        </div>
                        <Switch checked={proctoring} onCheckedChange={setProctoring} disabled />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Notification Settings */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-primary" />
                      <CardTitle>Notifications</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          Invitation Email
                        </Label>
                        <p className="text-sm text-muted-foreground">Send to participants when session is created</p>
                      </div>
                      <Switch checked={invitationEmail} onCheckedChange={setInvitationEmail} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          Reminder Email
                        </Label>
                        <p className="text-sm text-muted-foreground">Send 24h before session start</p>
                      </div>
                      <Switch checked={reminderEmail} onCheckedChange={setReminderEmail} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          Result Email
                        </Label>
                        <p className="text-sm text-muted-foreground">Send results after completion</p>
                      </div>
                      <Switch checked={resultEmail} onCheckedChange={setResultEmail} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center gap-2">
                          <Bell className="h-4 w-4" />
                          Supervisor Alerts
                        </Label>
                        <p className="text-sm text-muted-foreground">Notify on anomalies and issues</p>
                      </div>
                      <Switch checked={supervisorAlerts} onCheckedChange={setSupervisorAlerts} />
                    </div>
                  </CardContent>
                </Card>

                {/* Summary & Actions */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle>Session Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tests:</span>
                        <span className="ml-2 font-semibold">{selectedTests.length}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="ml-2 font-semibold">{totalDuration}m</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Questions:</span>
                        <span className="ml-2 font-semibold">
                          {selectedTests.reduce((sum, t) => sum + t.questions, 0)}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Mode:</span>
                        <span className="ml-2 font-semibold">{mode.charAt(0).toUpperCase() + mode.slice(1)}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={handleSaveDraft}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Draft
                      </Button>
                      <Button 
                        onClick={handlePublish}
                        className="flex-1"
                        disabled={
                          !sessionName || 
                          selectedTests.length === 0 || 
                          !startDate || 
                          !startTime ||
                          !maxParticipants ||
                          (!permanentSession && (!endDate || !endTime))
                        }
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Create Session
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      );
    };

export default SessionBuilder;
