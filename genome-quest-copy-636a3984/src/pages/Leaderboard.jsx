import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Star, BookOpen, Layers, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function getScores() {
  const raw = localStorage.getItem("genome_quest_scores");
  return raw ? JSON.parse(raw) : [];
}

export function saveScore(mode, score, total, bestStreak) {
  const scores = getScores();
  scores.unshift({
    mode,
    score,
    total,
    bestStreak,
    percentage: Math.round((score / (total * 10)) * 100),
    date: new Date().toISOString(),
  });
  // Keep last 50
  localStorage.setItem("genome_quest_scores", JSON.stringify(scores.slice(0, 50)));
}

export default function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    setScores(getScores());
  }, []);

  const clearScores = () => {
    localStorage.removeItem("genome_quest_scores");
    setScores([]);
  };

  const best = scores.length > 0
    ? scores.reduce((a, b) => (a.percentage > b.percentage ? a : b))
    : null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20 pb-24 sm:pb-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold mb-1">Your Scores</h1>
            <p className="text-muted-foreground text-sm">Track your learning progress</p>
          </div>
          {scores.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearScores} className="text-muted-foreground">
              <Trash2 className="w-4 h-4 mr-1.5" />
              Clear
            </Button>
          )}
        </div>

        {/* Best score */}
        {best && (
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-border p-6 mb-8">
            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-3">
              <Trophy className="w-4 h-4" />
              Personal Best
            </div>
            <p className="text-4xl font-heading font-bold mb-1">{best.percentage}%</p>
            <p className="text-sm text-muted-foreground">
              {best.score} points in {best.mode} • Streak of {best.bestStreak}
            </p>
          </div>
        )}

        {/* Score list */}
        {scores.length === 0 ? (
          <div className="text-center py-16">
            <Star className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No scores yet. Play a game to get started!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {scores.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-4 bg-card rounded-xl border border-border px-4 py-3"
              >
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  {s.mode === "Quiz" ? (
                    <BookOpen className="w-4 h-4 text-primary" />
                  ) : (
                    <Layers className="w-4 h-4 text-accent" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{s.mode}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(s.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-heading font-bold">{s.percentage}%</p>
                  <p className="text-xs text-muted-foreground">{s.score} pts</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}