import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Award, Calendar } from "lucide-react";

const mockCertificates = [
  {
    id: 1,
    title: "Productivity Challenge Certificate",
    testName: "Productivity Challenge",
    dateIssued: "2025-11-05",
    score: 92,
    thumbnail: "/placeholder.svg",
  },
  {
    id: 2,
    title: "Leadership Assessment Certificate",
    testName: "Leadership Assessment",
    dateIssued: "2025-11-01",
    score: 78,
    thumbnail: "/placeholder.svg",
  },
  {
    id: 3,
    title: "Project Management Certificate",
    testName: "Project Management",
    dateIssued: "2025-10-28",
    score: 85,
    thumbnail: "/placeholder.svg",
  },
  {
    id: 4,
    title: "Communication Skills Certificate",
    testName: "Communication Skills",
    dateIssued: "2025-10-15",
    score: 95,
    thumbnail: "/placeholder.svg",
  },
];

export default function ParticipantCertificates() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Certificates</h1>
          <p className="text-muted-foreground mt-2">Download and share your earned certificates</p>
        </div>
        <Badge className="bg-primary/10 text-primary text-lg px-4 py-2">
          <Award className="h-5 w-5 mr-2" />
          {mockCertificates.length} Certificates
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCertificates.map((cert) => (
          <Card key={cert.id} className="hover:shadow-lg transition-all hover:-translate-y-1">
            <CardHeader className="pb-4">
              <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-purple-600/20 flex items-center justify-center mb-4">
                <Award className="h-16 w-16 text-primary" />
              </div>
              <CardTitle className="text-lg">{cert.title}</CardTitle>
              <CardDescription>{cert.testName}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Issued on
                  </span>
                  <span className="font-medium">{cert.dateIssued}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Score</span>
                  <Badge
                    className={
                      cert.score >= 90
                        ? "bg-green-500/10 text-green-600"
                        : cert.score >= 80
                        ? "bg-primary/10 text-primary"
                        : "bg-orange-500/10 text-orange-600"
                    }
                  >
                    {cert.score}%
                  </Badge>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-primary to-purple-600">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockCertificates.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Award className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Certificates Yet</h3>
            <p className="text-muted-foreground text-center">
              Complete tests and earn certificates to see them here
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
