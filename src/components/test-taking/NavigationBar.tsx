import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Flag, Send } from "lucide-react";

interface NavigationBarProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  isMarked: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToggleMark: () => void;
  onSubmit: () => void;
}

export function NavigationBar({
  currentQuestionIndex,
  totalQuestions,
  isMarked,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  onToggleMark,
  onSubmit,
}: NavigationBarProps) {
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="gap-2"
      >
        <ChevronLeft className="h-4 w-4" />
        Précédent
      </Button>

      <div className="flex items-center gap-2">
        <Button
          variant={isMarked ? "default" : "outline"}
          onClick={onToggleMark}
          className="gap-2"
        >
          <Flag className="h-4 w-4" />
          {isMarked ? "Marquée" : "Marquer"}
        </Button>

        {isLastQuestion && (
          <Button
            onClick={onSubmit}
            className="gap-2 bg-gradient-to-r from-primary to-purple-600"
          >
            <Send className="h-4 w-4" />
            Terminer le test
          </Button>
        )}
      </div>

      <Button
        variant="outline"
        onClick={onNext}
        disabled={!canGoNext}
        className="gap-2"
      >
        Suivant
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
