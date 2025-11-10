import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Timer } from "@/components/test-taking/Timer";
import { QuestionCard } from "@/components/test-taking/QuestionCard";
import { NavigationBar } from "@/components/test-taking/NavigationBar";
import { QuestionNavigator } from "@/components/test-taking/QuestionNavigator";
import { ResultSummary } from "@/components/test-taking/ResultSummary";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Mock data
const mockSession = {
  id: "1",
  title: "Session Agile & Scrum",
  testTitle: "Agile 101",
  testCounter: "Test 1 / 1",
  durationMinutes: 30,
  questions: [
    {
      id: 1,
      text: "Qu'est-ce qu'une méthodologie Agile ?",
      choices: [
        { id: "a", text: "Une approche de gestion de projet itérative et flexible" },
        { id: "b", text: "Une méthode de développement en cascade" },
        { id: "c", text: "Un langage de programmation" },
        { id: "d", text: "Un outil de gestion de version" },
      ],
      correctAnswer: "a",
    },
    {
      id: 2,
      text: "Quel est le rôle du Scrum Master ?",
      choices: [
        { id: "a", text: "Développer le produit" },
        { id: "b", text: "Faciliter le processus Scrum et éliminer les obstacles" },
        { id: "c", text: "Gérer le budget du projet" },
        { id: "d", text: "Tester le produit final" },
      ],
      correctAnswer: "b",
    },
    {
      id: 3,
      text: "Quelle est la durée recommandée d'un sprint ?",
      choices: [
        { id: "a", text: "1 jour" },
        { id: "b", text: "1 mois" },
        { id: "c", text: "2 à 4 semaines" },
        { id: "d", text: "6 mois" },
      ],
      correctAnswer: "c",
    },
    {
      id: 4,
      text: "Que signifie 'MVP' dans le contexte Agile ?",
      choices: [
        { id: "a", text: "Most Valuable Player" },
        { id: "b", text: "Minimum Viable Product" },
        { id: "c", text: "Maximum Value Proposition" },
        { id: "d", text: "Minimum Version Prototype" },
      ],
      correctAnswer: "b",
    },
    {
      id: 5,
      text: "Qu'est-ce qu'un 'Daily Standup' ?",
      choices: [
        { id: "a", text: "Une réunion quotidienne de 15 minutes pour synchroniser l'équipe" },
        { id: "b", text: "Une pause café obligatoire" },
        { id: "c", text: "Un exercice physique matinal" },
        { id: "d", text: "Une présentation hebdomadaire au client" },
      ],
      correctAnswer: "a",
    },
  ],
  settings: {
    showScoreImmediately: true,
    showCorrectAnswers: true,
    showDetailedStats: false,
    generateCertificate: true,
  },
};

export default function PrivateSessionTest() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [markedQuestions, setMarkedQuestions] = useState<Set<number>>(new Set());
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const currentQuestion = mockSession.questions[currentQuestionIndex];
  const answeredQuestions = new Set(Object.keys(answers).map(Number));

  const handleAnswerSelect = (answerId: string) => {
    setAnswers({ ...answers, [currentQuestionIndex]: answerId });
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < mockSession.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleToggleMark = () => {
    const newMarked = new Set(markedQuestions);
    if (newMarked.has(currentQuestionIndex)) {
      newMarked.delete(currentQuestionIndex);
    } else {
      newMarked.add(currentQuestionIndex);
    }
    setMarkedQuestions(newMarked);
  };

  const handleSubmit = () => {
    setShowSubmitDialog(true);
  };

  const confirmSubmit = () => {
    setShowSubmitDialog(false);
    setTestCompleted(true);
  };

  const handleTimeUp = () => {
    setTestCompleted(true);
  };

  const calculateResults = () => {
    let correct = 0;
    mockSession.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / mockSession.questions.length) * 100);
    return { score, correct, passed: score >= 70 };
  };

  if (testCompleted) {
    const results = calculateResults();
    return (
      <ResultSummary
        score={results.score}
        totalQuestions={mockSession.questions.length}
        correctAnswers={results.correct}
        timeSpent="22 min 34 sec"
        passed={results.passed}
        showCorrectAnswers={mockSession.settings.showCorrectAnswers}
        showDetailedStats={mockSession.settings.showDetailedStats}
        certificateAvailable={mockSession.settings.generateCertificate && results.passed}
        isGuest={false}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="space-y-1">
              <h1 className="text-xl font-bold">{mockSession.title}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{mockSession.testTitle}</span>
                <span>•</span>
                <Badge variant="outline">{mockSession.testCounter}</Badge>
              </div>
            </div>
            <Timer durationMinutes={mockSession.durationMinutes} onTimeUp={handleTimeUp} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          {/* Question Area */}
          <div className="space-y-6">
            <QuestionCard
              question={currentQuestion}
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={mockSession.questions.length}
              selectedAnswer={answers[currentQuestionIndex] || null}
              onAnswerSelect={handleAnswerSelect}
            />

            <NavigationBar
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={mockSession.questions.length}
              isMarked={markedQuestions.has(currentQuestionIndex)}
              canGoPrevious={currentQuestionIndex > 0}
              canGoNext={currentQuestionIndex < mockSession.questions.length - 1}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onToggleMark={handleToggleMark}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Question Navigator */}
          <div className="lg:sticky lg:top-24 h-fit">
            <QuestionNavigator
              totalQuestions={mockSession.questions.length}
              currentQuestionIndex={currentQuestionIndex}
              answeredQuestions={answeredQuestions}
              markedQuestions={markedQuestions}
              onQuestionSelect={setCurrentQuestionIndex}
            />
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Terminer le test ?</AlertDialogTitle>
            <AlertDialogDescription>
              Vous avez répondu à {answeredQuestions.size} question(s) sur{" "}
              {mockSession.questions.length}. Êtes-vous sûr de vouloir soumettre votre test ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continuer le test</AlertDialogCancel>
            <AlertDialogAction onClick={confirmSubmit}>Soumettre</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
