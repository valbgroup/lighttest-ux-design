import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuestionNavigatorProps {
  totalQuestions: number;
  currentQuestionIndex: number;
  answeredQuestions: Set<number>;
  markedQuestions: Set<number>;
  onQuestionSelect: (index: number) => void;
}

export function QuestionNavigator({
  totalQuestions,
  currentQuestionIndex,
  answeredQuestions,
  markedQuestions,
  onQuestionSelect,
}: QuestionNavigatorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Navigation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: totalQuestions }, (_, i) => i).map((index) => {
            const isAnswered = answeredQuestions.has(index);
            const isMarked = markedQuestions.has(index);
            const isCurrent = index === currentQuestionIndex;

            return (
              <Button
                key={index}
                variant={isCurrent ? "default" : isAnswered ? "secondary" : "outline"}
                size="sm"
                onClick={() => onQuestionSelect(index)}
                className="relative h-10 w-10 p-0"
              >
                {index + 1}
                {isMarked && (
                  <Flag className="absolute -top-1 -right-1 h-3 w-3 fill-destructive text-destructive" />
                )}
              </Button>
            );
          })}
        </div>

        <div className="mt-4 space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-primary" />
            <span>Question actuelle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-secondary" />
            <span>Répondue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded border-2" />
            <span>Non répondue</span>
          </div>
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 fill-destructive text-destructive" />
            <span>Marquée</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
