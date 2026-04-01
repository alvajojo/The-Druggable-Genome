import { Flame, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function ScoreDisplay({ score, streak, totalQuestions, currentQuestion }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-4">
        {/* Score */}
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold font-heading">{score}</span>
        </div>

        {/* Streak */}
        {streak > 1 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1.5 bg-accent/10 text-accent px-2 py-0.5 rounded-full"
          >
            <Flame className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">{streak}x</span>
          </motion.div>
        )}
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        <Zap className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground font-medium">
          {currentQuestion}/{totalQuestions}
        </span>
      </div>
    </div>
  );
}