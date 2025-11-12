import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, Mail, MessageCircle, FileText, Ticket } from "lucide-react";
import { toast } from "sonner";

interface TicketData {
  id: string;
  object: string;
  category: "Bug" | "License" | "Performance" | "Divers" | "Content";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  workspace?: string;
  date: string;
}

const mockTickets: TicketData[] = [
  {
    id: "T-001",
    object: "Session creation error",
    category: "Bug",
    status: "In Progress",
    date: "2025-01-15",
  },
  {
    id: "T-002",
    object: "License renewal question",
    category: "License",
    status: "Open",
    date: "2025-01-14",
  },
];

const mockWorkspaces = [
  { id: "ws1", name: "Workspace Alpha" },
  { id: "ws2", name: "Workspace Beta" },
];

const faqs = [
  {
    question: "How do I create a new test?",
    answer: "Navigate to Tests > Standard Tests or Recruitment Tests, then click 'Create New Test'. Fill in the required information and add your questions.",
  },
  {
    question: "Can I import questions from Excel?",
    answer: "Yes, go to QCM Management and use the 'Import' button. Download our template first to ensure your file is in the correct format.",
  },
  {
    question: "How do I manage participant groups?",
    answer: "Go to Workspace > Participants. You can create groups, add participants, and assign them to specific test sessions.",
  },
];

export default function ClientHelp() {
  const [tickets, setTickets] = useState<TicketData[]>(mockTickets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    object: "",
    category: "Bug" as TicketData["category"],
    workspace: "",
    message: "",
  });

  const handleSubmitTicket = () => {
    if (!formData.object || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newTicket: TicketData = {
      id: `T-${String(tickets.length + 1).padStart(3, "0")}`,
      object: formData.object,
      category: formData.category,
      status: "Open",
      workspace: formData.workspace || undefined,
      date: new Date().toISOString().split("T")[0],
    };

    setTickets([...tickets, newTicket]);
    
    if (formData.category === "Content") {
      toast.success("Ticket sent to Participants Tickets module");
    } else {
      toast.success("Ticket sent to Business Support");
    }

    setFormData({ object: "", category: "Bug", workspace: "", message: "" });
    setIsDialogOpen(false);
  };

  const getStatusBadge = (status: TicketData["status"]) => {
    const variants = {
      Open: "default",
      "In Progress": "secondary",
      Resolved: "outline",
      Closed: "outline",
    };
    return <Badge variant={variants[status] as any}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Help Center</h1>
        <p className="text-muted-foreground mt-2">Get support and find answers</p>
      </div>

      <Tabs defaultValue="tickets" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tickets">Ticket Management</TabsTrigger>
          <TabsTrigger value="contact">Contact Support</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">My Tickets</h2>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Ticket
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Support Ticket</DialogTitle>
                  <DialogDescription>
                    Submit your issue or question to our support team
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="object">Object *</Label>
                    <Input
                      id="object"
                      value={formData.object}
                      onChange={(e) => setFormData({ ...formData, object: e.target.value })}
                      placeholder="Brief description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value: TicketData["category"]) =>
                        setFormData({ ...formData, category: value, workspace: "" })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bug">Bug</SelectItem>
                        <SelectItem value="License">License</SelectItem>
                        <SelectItem value="Performance">Performance</SelectItem>
                        <SelectItem value="Divers">Divers</SelectItem>
                        <SelectItem value="Content">Content</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.category === "Content" && (
                    <div className="space-y-2">
                      <Label htmlFor="workspace">Workspace *</Label>
                      <Select
                        value={formData.workspace}
                        onValueChange={(value) => setFormData({ ...formData, workspace: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select workspace" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockWorkspaces.map((ws) => (
                            <SelectItem key={ws.id} value={ws.id}>
                              {ws.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your issue in detail..."
                      rows={5}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmitTicket}>Submit Ticket</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket ID</TableHead>
                  <TableHead>Object</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.id}</TableCell>
                    <TableCell>{ticket.object}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{ticket.category}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                    <TableCell className="text-muted-foreground">{ticket.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Contact Support</CardTitle>
              <CardDescription>Get in touch with our support team</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Email Support</p>
                  <p className="text-sm text-muted-foreground">support@lighttest.com</p>
                  <p className="text-xs text-muted-foreground mt-1">Response within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Phone Support</p>
                  <p className="text-sm text-muted-foreground">+213 23 45 67 89</p>
                  <p className="text-xs text-muted-foreground mt-1">Monday - Friday, 9 AM - 6 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faq" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Find quick answers to common questions</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}