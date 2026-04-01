import { motion } from "framer-motion";
import { Trophy, Star, RotateCcw, Home, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function GameResults({ score, total, streak, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  let grade, gradeColor, message;
  if (percentage >= 90) {
    grade = "Genome Master";
    gradeColor = "text-accent";
    message = "Outstanding! You have a deep understanding of genomics data.";
  } else if (percentage >= 70) {
    grade = "Expert Researcher";
    gradeColor = "text-primary";
    message = "Great work! You're well on your way to mastering these datasets.";
  } else if (percentage >= 50) {
    grade = "Lab Apprentice";
    gradeColor = "text-chart-4";
    message = "Good start! Keep playing to deepen your knowledge.";
  } else {
    grade = "Curious Learner";
    gradeColor = "text-muted-foreground";
    message = "Every scientist starts somewhere. Try again to learn more!";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center max-w-md mx-auto"
    >
      {/* Trophy */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6"
      >
        <Trophy className={`w-10 h-10 ${gradeColor}`} />
      </motion.div>

      <h2 className="text-3xl font-heading font-bold mb-2">{grade}</h2>
      <p className="text-muted-foreground mb-8">{message}</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-xl border border-border p-4">
          <Star className="w-5 h-5 text-primary mx-auto mb-2" />
          <p className="text-2xl font-heading font-bold">{score}</p>
          <p className="text-xs text-muted-foreground">Points</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <Trophy className="w-5 h-5 text-chart-4 mx-auto mb-2" />
          <p className="text-2xl font-heading font-bold">{percentage}%</p>
          <p className="text-xs text-muted-foreground">Accuracy</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <Flame className="w-5 h-5 text-destructive mx-auto mb-2" />
          <p className="text-2xl font-heading font-bold">{streak}</p>
          <p className="text-xs text-muted-foreground">Best Streak</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={onRestart} variant="default" className="gap-2 font-heading">
          <RotateCcw className="w-4 h-4" />
          Play Again
        </Button>
        <Button asChild variant="outline" className="gap-2 font-heading">
          <Link to="/">
            <Home className="w-4 h-4" />
            Home
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}