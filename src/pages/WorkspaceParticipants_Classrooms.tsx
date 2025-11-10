// Classrooms Tab Content Component
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { School, MoreVertical } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const ClassroomsTab = () => {
  const { toast } = useToast();
  const [showClassroomDialog, setShowClassroomDialog] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <School className="h-5 w-5 text-primary" />
            <div>
              <CardTitle>Classrooms</CardTitle>
              <CardDescription>
                Each participant can belong to only one classroom (or none)
              </CardDescription>
            </div>
          </div>
          <Dialog open={showClassroomDialog} onOpenChange={setShowClassroomDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <School className="h-4 w-4" />
                Create Classroom
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Classroom</DialogTitle>
                <DialogDescription>
                  Create a new classroom for organizing participants
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="classroomName">Classroom Name *</Label>
                  <Input id="classroomName" placeholder="e.g., Class A - 2024" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="classroomDescription">Description</Label>
                  <Textarea id="classroomDescription" placeholder="Classroom description..." />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowClassroomDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast({
                      title: "Classroom created",
                      description: "Classroom has been created successfully.",
                    });
                    setShowClassroomDialog(false);
                  }}>
                    Create Classroom
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Classroom Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Participants</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Class A - 2024</TableCell>
              <TableCell>First year students - Fall semester</TableCell>
              <TableCell>
                <Badge variant="secondary">32 participants</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Classroom</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      Delete Classroom
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Class B - 2024</TableCell>
              <TableCell>Second year students - Advanced track</TableCell>
              <TableCell>
                <Badge variant="secondary">28 participants</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Classroom</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      Delete Classroom
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Evening Program</TableCell>
              <TableCell>Part-time evening classes for working professionals</TableCell>
              <TableCell>
                <Badge variant="secondary">18 participants</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Classroom</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      Delete Classroom
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
