import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROTEIN_SORT_DATA, shuffleArray } from "../lib/gameData";
import { saveScore } from "./Leaderboard";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, RotateCcw, HelpCircle, ChevronRight, Layers } from "lucide-react";
import GameResults from "../components/GameResults";

const FAMILIES = ["GPCR", "Ion Channel", "Kinase"];
const FAMILY_COLORS = {
  "GPCR": "border-primary bg-primary/5 hover:bg-primary/10",
  "Ion Channel": "border-accent bg-accent/5 hover:bg-accent/10",
  "Kinase": "border-chart-4 bg-chart-4/5 hover:bg-chart-4/10",
};
const FAMILY_ACTIVE = {
  "GPCR": "border-primary bg-primary/15 ring-2 ring-primary/30",
  "Ion Channel": "border-accent bg-accent/15 ring-2 ring-accent/30",
  "Kinase": "border-chart-4 bg-chart-4/15 ring-2 ring-chart-4/30",
};

export default function ProteinSort() {
  const [gameState, setGameState] = useState("playing");
  const [proteins] = useState(() => shuffleArray(PROTEIN_SORT_DATA).slice(0, 12));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const currentProtein = proteins[currentIndex];

  const handleSort = useCallback((family) => {
    if (feedback) return;
    const isCorrect = currentProtein.family === family;

    if (isCorrect) {
      setScore(s => s + 10);
      setStreak(s => {
        const n = s + 1;
        setBestStreak(b => Math.max(b, n));
        return n;
      });
    } else {
      setStreak(0);
    }

    setFeedback({ isCorrect, correctFamily: currentProtein.family });
  }, [feedback, currentProtein, streak]);

  const nextProtein = useCallback(() => {
    setFeedback(null);
    setShowHint(false);
    if (currentIndex + 1 >= proteins.length) {
      saveScore("Protein Sort", score, proteins.length, bestStreak);
      setGameState("finished");
    } else {
      setCurrentIndex(i => i + 1);
    }
  }, [currentIndex, proteins.length]);

  const restart = () => {
    setGameState("playing");
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setShowHint(false);
  };

  if (gameState === "finished") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20 pb-24 sm:pb-12">
        <GameResults score={score} total={proteins.length} streak={bestStreak} onRestart={restart} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 pb-24 sm:pb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-xl font-heading font-bold">Protein Sort</h1>
        <span className="text-sm text-muted-foreground">
          {currentIndex + 1}/{proteins.length}
        </span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-8">
        <motion.div
          className="h-full bg-primary rounded-full"
          animate={{ width: `${((currentIndex + 1) / proteins.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Score */}
      <div className="flex items-center gap-4 mb-8 text-sm font-medium">
        <span>Score: <strong className="font-heading">{score}</strong></span>
        {streak > 1 && (
          <motion.span
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="text-accent font-heading"
          >
            🔥 {streak}x streak
          </motion.span>
        )}
      </div>

      {/* Protein Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="bg-card rounded-2xl border border-border p-6 sm:p-8 mb-6 text-center"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Layers className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-lg sm:text-xl font-heading font-semibold mb-3">
            {currentProtein.name}
          </h2>

          {/* Hint */}
          {!showHint && !feedback && (
            <button
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Show hint
            </button>
          )}
          {showHint && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-muted-foreground italic"
            >
              {currentProtein.hint}
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Family buttons */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {FAMILIES.map(family => {
          let style = FAMILY_COLORS[family];
          if (feedback) {
            if (family === feedback.correctFamily) {
              style = FAMILY_ACTIVE[family];
            } else {
              style = "border-border bg-muted/40 opacity-50";
            }
          }
          return (
            <button
              key={family}
              onClick={() => handleSort(family)}
              disabled={!!feedback}
              className={`rounded-xl border-2 p-4 text-center transition-all ${style}`}
            >
              <span className="text-sm font-heading font-semibold">{family}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className={`rounded-xl p-4 flex items-center gap-3 mb-4 ${
              feedback.isCorrect ? "bg-accent/10 border border-accent/20" : "bg-destructive/10 border border-destructive/20"
            }`}>
              {feedback.isCorrect ? (
                <CheckCircle className="w-5 h-5 text-accent shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-destructive shrink-0" />
              )}
              <p className="text-sm">
                {feedback.isCorrect
                  ? "Correct! Great sorting."
                  : `This protein belongs to the ${feedback.correctFamily} family.`}
              </p>
            </div>
            <div className="flex justify-end">
              <Button onClick={nextProtein} className="gap-2 font-heading">
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}