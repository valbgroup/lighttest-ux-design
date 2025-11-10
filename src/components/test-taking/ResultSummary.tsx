import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Award, Download, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

interface ResultSummaryProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: string;
  passed: boolean;
  showCorrectAnswers: boolean;
  showDetailedStats: boolean;
  certificateAvailable: boolean;
  isGuest: boolean;
}

export function ResultSummary({
  score,
  totalQuestions,
  correctAnswers,
  timeSpent,
  passed,
  showCorrectAnswers,
  showDetailedStats,
  certificateAvailable,
  isGuest,
}: ResultSummaryProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-background to-accent/20">
      <Card className="max-w-2xl w-full animate-scale-in">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            {passed ? (
              <CheckCircle2 className="h-20 w-20 text-green-500" />
            ) : (
              <XCircle className="h-20 w-20 text-destructive" />
            )}
          </div>
          <CardTitle className="text-3xl">
            {passed ? "Félicitations !" : "Test terminé"}
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            {passed
              ? "Vous avez réussi ce test avec succès"
              : "Continuez vos efforts pour progresser"}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Score */}
          <div className="text-center space-y-2">
            <div className="text-6xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              {score}%
            </div>
            <Progress value={score} className="h-3" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold">{correctAnswers}</div>
                <p className="text-sm text-muted-foreground">Réponses correctes</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold">{totalQuestions}</div>
                <p className="text-sm text-muted-foreground">Questions totales</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Temps total : <span className="font-semibold">{timeSpent}</span>
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {certificateAvailable && passed && (
              <Button className="w-full gap-2 bg-gradient-to-r from-primary to-purple-600">
                <Award className="h-4 w-4" />
                Télécharger le certificat
              </Button>
            )}

            {showCorrectAnswers && (
              <Button variant="outline" className="w-full gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Voir les corrections
              </Button>
            )}

            {showDetailedStats && (
              <Button variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" />
                Voir les statistiques détaillées
              </Button>
            )}

            {!isGuest && (
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => navigate("/participant/dashboard")}
              >
                <Home className="h-4 w-4" />
                Retour au tableau de bord
              </Button>
            )}
          </div>

          {isGuest && (
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Vous êtes en mode invité. Vos résultats ne seront pas sauvegardés.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
