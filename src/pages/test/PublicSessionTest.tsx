import { useState } from "react";
import { useParams } from "react-router-dom";
import { Timer } from "@/components/test-taking/Timer";
import { QuestionCard } from "@/components/test-taking/QuestionCard";
import { NavigationBar } from "@/components/test-taking/NavigationBar";
import { QuestionNavigator } from "@/components/test-taking/QuestionNavigator";
import { ResultSummary } from "@/components/test-taking/ResultSummary";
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

// Mock data for public session
const mockPublicTest = {
  sessionCode: "ABC123",
  title: "Test de Productivité - Session Publique",
  testTitle: "Productivity Challenge",
  testCounter: "Test 1 / 1",
  durationMinutes: 20,
  questions: [
    {
      id: 1,
      text: "Quelle technique de gestion du temps utilise des intervalles de 25 minutes ?",
      choices: [
        { id: "a", text: "La technique Pomodoro" },
        { id: "b", text: "La méthode GTD" },
        { id: "c", text: "La matrice d'Eisenhower" },
        { id: "d", text: "La règle des 2 minutes" },
      ],
      correctAnswer: "a",
    },
    {
      id: 2,
      text: "Que signifie l'acronyme SMART dans la définition d'objectifs ?",
      choices: [
        { id: "a", text: "Simple, Mesurable, Atteignable, Réaliste, Temporel" },
        { id: "b", text: "Spécifique, Mesurable, Atteignable, Réaliste, Temporel" },
        { id: "c", text: "Spécifique, Mesurable, Ambitieux, Rigoureux, Temporel" },
        { id: "d", text: "Stratégique, Mesurable, Atteignable, Rapide, Temporel" },
      ],
      correctAnswer: "b",
    },
    {
      id: 3,
      text: "Quel est le principe de la règle des 80/20 (Pareto) ?",
      choices: [
        { id: "a", text: "80% du temps doit être consacré au travail, 20% aux pauses" },
        { id: "b", text: "80% des résultats proviennent de 20% des efforts" },
        { id: "c", text: "Travailler 80 minutes et se reposer 20 minutes" },
        { id: "d", text: "80% de planification, 20% d'exécution" },
      ],
      correctAnswer: "b",
    },
  ],
  settings: {
    showScoreImmediately: true,
    showCorrectAnswers: false,
    showDetailedStats: false,
    generateCertificate: false,
  },
};

export default function PublicSessionTest() {
  const { sessionCode } = useParams();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [markedQuestions, setMarkedQuestions] = useState<Set<number>>(new Set());
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const currentQuestion = mockPublicTest.questions[currentQuestionIndex];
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
    if (currentQuestionIndex < mockPublicTest.questions.length - 1) {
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
    mockPublicTest.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / mockPublicTest.questions.length) * 100);
    return { score, correct, passed: score >= 70 };
  };

  if (testCompleted) {
    const results = calculateResults();
    return (
      <ResultSummary
        score={results.score}
        totalQuestions={mockPublicTest.questions.length}
        correctAnswers={results.correct}
        timeSpent="15 min 42 sec"
        passed={results.passed}
        showCorrectAnswers={mockPublicTest.settings.showCorrectAnswers}
        showDetailedStats={mockPublicTest.settings.showDetailedStats}
        certificateAvailable={mockPublicTest.settings.generateCertificate && results.passed}
        isGuest={true}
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
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{mockPublicTest.title}</h1>
                <Badge variant="secondary">Public</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{mockPublicTest.testTitle}</span>
                <span>•</span>
                <Badge variant="outline">{mockPublicTest.testCounter}</Badge>
              </div>
            </div>
            <Timer durationMinutes={mockPublicTest.durationMinutes} onTimeUp={handleTimeUp} />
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
              totalQuestions={mockPublicTest.questions.length}
              selectedAnswer={answers[currentQuestionIndex] || null}
              onAnswerSelect={handleAnswerSelect}
            />

            <NavigationBar
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={mockPublicTest.questions.length}
              isMarked={markedQuestions.has(currentQuestionIndex)}
              canGoPrevious={currentQuestionIndex > 0}
              canGoNext={currentQuestionIndex < mockPublicTest.questions.length - 1}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onToggleMark={handleToggleMark}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Question Navigator */}
          <div className="lg:sticky lg:top-24 h-fit">
            <QuestionNavigator
              totalQuestions={mockPublicTest.questions.length}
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
              {mockPublicTest.questions.length}. Êtes-vous sûr de vouloir soumettre votre test ?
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
