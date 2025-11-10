import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Play, Clock, FileText, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock session data
const mockPublicSession = {
  sessionCode: "ABC123",
  title: "Test de Productivité - Session Publique",
  testTitle: "Productivity Challenge",
  description:
    "Évaluez vos compétences en gestion du temps et productivité. Ce test contient 10 questions et dure 20 minutes.",
  organizer: "LightX Global",
  duration: "20 minutes",
  questionCount: 10,
  formFields: {
    firstName: { required: true, label: "Prénom" },
    lastName: { required: true, label: "Nom" },
    email: { required: true, label: "Email" },
    company: { required: false, label: "Entreprise" },
    wilaya: { required: true, label: "Wilaya" },
  },
};

const wilayas = [
  "Adrar",
  "Chlef",
  "Laghouat",
  "Oum El Bouaghi",
  "Batna",
  "Béjaïa",
  "Biskra",
  "Béchar",
  "Blida",
  "Bouira",
  "Alger",
  // Add more as needed
];

export default function PublicSessionWelcome() {
  const { sessionCode } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    wilaya: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.wilaya) {
      toast({
        title: "Champs requis manquants",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    // Navigate to test
    navigate(`/test/${sessionCode}/start`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/20 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full animate-fade-in">
        <CardHeader className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="h-4 w-4" />
              <span>Session Publique</span>
            </div>
            <CardTitle className="text-3xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              {mockPublicSession.title}
            </CardTitle>
            <CardDescription className="text-base">
              {mockPublicSession.description}
            </CardDescription>
          </div>

          {/* Session Info */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">{mockPublicSession.duration}</div>
                <div className="text-xs text-muted-foreground">Durée</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">{mockPublicSession.questionCount}</div>
                <div className="text-xs text-muted-foreground">Questions</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">{mockPublicSession.organizer}</div>
                <div className="text-xs text-muted-foreground">Organisé par</div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">
                  Prénom <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  placeholder="Votre prénom"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">
                  Nom <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  placeholder="Votre nom"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="votre.email@exemple.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Entreprise</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                placeholder="Nom de votre entreprise (optionnel)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wilaya">
                Wilaya <span className="text-destructive">*</span>
              </Label>
              <Select value={formData.wilaya} onValueChange={(value) => handleInputChange("wilaya", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez votre wilaya" />
                </SelectTrigger>
                <SelectContent>
                  {wilayas.map((wilaya) => (
                    <SelectItem key={wilaya} value={wilaya}>
                      {wilaya}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full gap-2 bg-gradient-to-r from-primary to-purple-600 text-lg py-6"
            >
              <Play className="h-5 w-5" />
              Commencer le test
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              En commençant ce test, vous acceptez que vos réponses soient enregistrées et analysées.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
