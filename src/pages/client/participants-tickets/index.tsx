import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface ParticipantTicket {
  id: string;
  participantName: string;
  participantEmail: string;
  category: "Content";
  workspace: string;
  status: "Open" | "Resolved" | "Closed";
  message: string;
  date: string;
}

const mockTickets: ParticipantTicket[] = [
  {
    id: "PT-001",
    participantName: "Sarah Amrani",
    participantEmail: "s.amrani@example.com",
    category: "Content",
    workspace: "Workspace Alpha",
    status: "Open",
    message: "Question about test content in Module 3",
    date: "2025-01-15",
  },
  {
    id: "PT-002",
    participantName: "Malik Bensaid",
    participantEmail: "m.bensaid@example.com",
    category: "Content",
    workspace: "Workspace Beta",
    status: "Resolved",
    message: "Clarification needed on question 12",
    date: "2025-01-14",
  },
];

export default function ParticipantsTickets() {
  const [tickets] = useState<ParticipantTicket[]>(mockTickets);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.participantEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: ParticipantTicket["status"]) => {
    const variants = {
      Open: "default",
      Resolved: "secondary",
      Closed: "outline",
    };
    return <Badge variant={variants[status] as any}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Participants Tickets</h1>
        <p className="text-muted-foreground mt-2">
          Manage content-related tickets from participants
        </p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by participant or message..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="Resolved">Resolved</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket ID</TableHead>
              <TableHead>Participant</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Workspace</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell className="font-medium">{ticket.id}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{ticket.participantName}</p>
                    <p className="text-sm text-muted-foreground">{ticket.participantEmail}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{ticket.category}</Badge>
                </TableCell>
                <TableCell>{ticket.workspace}</TableCell>
                <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                <TableCell className="max-w-xs truncate">{ticket.message}</TableCell>
                <TableCell className="text-muted-foreground">{ticket.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}