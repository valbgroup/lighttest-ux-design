import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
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
import { 
  ChevronLeft, Search, GripVertical, Trash2, Plus, Clock, 
  Users, Calendar, Lock, Shield, Mail, Bell, Save, Send,
  FileText, Filter
} from "lucide-react";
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
  const [globalDuration, setGlobalDuration] = useState("");
  const [mode, setMode] = useState("Public");
  const [participants, setParticipants] = useState("");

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

  const handlePublish = () => {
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

    const message = permanentSession 
      ? "Permanent session active — no expiration date." 
      : `"${sessionName}" has been scheduled`;

    toast({
      title: "Session created successfully",
      description: message,
    });
    
    // Navigate back to appropriate session management page
    if (isRecruitmentSession) {
      navigate("/tests/recruitment/sessions");
    } else {
      navigate("/tests/standard/sessions");
    }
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
                  <BreadcrumbLink href={isRecruitmentSession ? "/tests/recruitment/sessions" : "/tests/standard/sessions"}>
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
              <Button variant="outline" onClick={() => navigate(isRecruitmentSession ? "/tests/recruitment/sessions" : "/tests/standard/sessions")}>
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

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Input
                          id="timezone"
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="globalDuration">Global Duration (optional)</Label>
                        <Input
                          id="globalDuration"
                          type="number"
                          placeholder="Override total duration"
                          value={globalDuration}
                          onChange={(e) => setGlobalDuration(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Session Mode</Label>
                      <div className="flex gap-4">
                        <Button
                          variant={mode === "Public" ? "default" : "outline"}
                          onClick={() => setMode("Public")}
                          className="flex-1"
                        >
                          Public
                        </Button>
                        <Button
                          variant={mode === "Private" ? "default" : "outline"}
                          onClick={() => setMode("Private")}
                          className="flex-1"
                        >
                          Private
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="participants">Participants</Label>
                      <Textarea
                        id="participants"
                        placeholder="Enter email addresses (comma-separated) or import CSV..."
                        value={participants}
                        onChange={(e) => setParticipants(e.target.value)}
                        rows={3}
                      />
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Plus className="h-3 w-3 mr-2" />
                          Import CSV
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="h-3 w-3 mr-2" />
                          Select Group
                        </Button>
                      </div>
                    </div>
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
                        <span className="ml-2 font-semibold">{mode}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1">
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
      </div>
    </div>
  );
};

export default SessionBuilder;
