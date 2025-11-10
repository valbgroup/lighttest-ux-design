import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Question {
  id: number;
  text: string;
  choices: { id: string; text: string }[];
}

interface QuestionCardProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onAnswerSelect: (answerId: string) => void;
}

export function QuestionCard({
  question,
  currentQuestionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
}: QuestionCardProps) {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm text-muted-foreground">
            Question {currentQuestionIndex + 1} / {totalQuestions}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg font-medium leading-relaxed">{question.text}</p>

        <RadioGroup value={selectedAnswer || ""} onValueChange={onAnswerSelect}>
          <div className="space-y-3">
            {question.choices.map((choice) => (
              <div
                key={choice.id}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:bg-accent/50 ${
                  selectedAnswer === choice.id
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                onClick={() => onAnswerSelect(choice.id)}
              >
                <RadioGroupItem value={choice.id} id={choice.id} />
                <Label htmlFor={choice.id} className="flex-1 cursor-pointer">
                  {choice.text}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
