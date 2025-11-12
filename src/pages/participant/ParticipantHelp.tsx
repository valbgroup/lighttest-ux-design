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
import { Plus, Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";

interface TicketData {
  id: string;
  object: string;
  category: "Technique" | "Content";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  workspace?: string;
  date: string;
}

const mockTickets: TicketData[] = [
  {
    id: "PT-001",
    object: "Cannot access test session",
    category: "Technique",
    status: "Open",
    date: "2025-01-15",
  },
];

const mockWorkspaces = [
  { id: "ws1", name: "Math Course 2024" },
  { id: "ws2", name: "Science Program" },
];

const faqs = [
  {
    question: "How do I start a test?",
    answer:
      "To start a test, navigate to 'My Test Sessions' and click on the 'Start' button next to any available test. Make sure you have a stable internet connection.",
  },
  {
    question: "Can I pause a test and continue later?",
    answer:
      "Yes, you can pause most tests by closing the window. Your progress will be saved automatically. Navigate back to 'My Test Sessions' and click 'Continue' to resume.",
  },
  {
    question: "How do I download my certificates?",
    answer:
      "Go to 'My Certificates' section and click the 'Download PDF' button on any certificate you've earned.",
  },
];

export default function ParticipantHelp() {
  const [tickets, setTickets] = useState<TicketData[]>(mockTickets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    object: "",
    category: "Technique" as TicketData["category"],
    workspace: "",
    message: "",
  });

  const handleSubmitTicket = () => {
    if (!formData.object || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newTicket: TicketData = {
      id: `PT-${String(tickets.length + 1).padStart(3, "0")}`,
      object: formData.object,
      category: formData.category,
      status: "Open",
      workspace: formData.workspace || undefined,
      date: new Date().toISOString().split("T")[0],
    };

    setTickets([...tickets, newTicket]);
    
    if (formData.category === "Content") {
      toast.success("Ticket sent to Client Participants Tickets");
    } else {
      toast.success("Ticket sent to Business Support");
    }

    setFormData({ object: "", category: "Technique", workspace: "", message: "" });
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
    <div className="space-y-6 animate-fade-in">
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
                <Button className="bg-gradient-to-r from-primary to-purple-600">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Ticket
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Support Ticket</DialogTitle>
                  <DialogDescription>
                    Submit your issue or question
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
                        <SelectItem value="Technique">Technique</SelectItem>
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
                  <Button onClick={handleSubmitTicket} className="bg-gradient-to-r from-primary to-purple-600">
                    Submit Ticket
                  </Button>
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
                  <p className="text-xs text-muted-foreground mt-1">We typically respond within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Live Chat</p>
                  <p className="text-sm text-muted-foreground">Available Monday - Friday, 9 AM - 6 PM</p>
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
