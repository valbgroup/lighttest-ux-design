import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

interface TimerProps {
  durationMinutes: number;
  onTimeUp: () => void;
}

export function Timer({ durationMinutes, onTimeUp }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60); // in seconds

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isLowTime = timeLeft < 300; // less than 5 minutes

  return (
    <Card className={`px-4 py-2 flex items-center gap-2 ${isLowTime ? "border-destructive bg-destructive/5" : ""}`}>
      <Clock className={`h-4 w-4 ${isLowTime ? "text-destructive" : "text-muted-foreground"}`} />
      <span className={`font-mono text-lg font-semibold ${isLowTime ? "text-destructive" : ""}`}>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </Card>
  );
}
