import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { QUIZ_QUESTIONS, CATEGORIES, shuffleArray } from "../lib/gameData";
import { saveScore } from "./Leaderboard";
import QuizCard from "../components/QuizCard";
import ScoreDisplay from "../components/ScoreDisplay";
import GameResults from "../components/GameResults";
import { Button } from "@/components/ui/button";
import { Shuffle, Filter } from "lucide-react";

export default function QuizGame() {
  const [gameState, setGameState] = useState("setup"); // setup | playing | finished
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const startGame = useCallback(() => {
    let pool = selectedCategory === "all"
      ? [...QUIZ_QUESTIONS]
      : QUIZ_QUESTIONS.filter(q => q.category === selectedCategory);
    
    const shuffled = shuffleArray(pool).slice(0, 15);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setGameState("playing");
  }, [selectedCategory]);

  const handleAnswer = useCallback((isCorrect) => {
    if (isCorrect) {
      const bonus = streak >= 3 ? 15 : streak >= 1 ? 12 : 10;
      setScore(s => s + bonus);
      setStreak(s => {
        const newStreak = s + 1;
        setBestStreak(b => Math.max(b, newStreak));
        return newStreak;
      });
    } else {
      setStreak(0);
    }

    if (currentIndex + 1 >= questions.length) {
      const finalScore = isCorrect ? score + (streak >= 3 ? 15 : streak >= 1 ? 12 : 10) : score;
      saveScore("Quiz", finalScore, questions.length, Math.max(bestStreak, isCorrect ? streak + 1 : bestStreak));
      setGameState("finished");
    } else {
      setCurrentIndex(i => i + 1);
    }
  }, [streak, currentIndex, questions.length]);

  const restart = () => setGameState("setup");

  if (gameState === "setup") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20 pb-24 sm:pb-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-heading font-bold mb-2">Knowledge Quiz</h1>
          <p className="text-muted-foreground mb-8">Choose a category and test your knowledge about IDG & GTEx data.</p>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Category</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                All Topics
              </button>
              {Object.values(CATEGORIES).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={startGame} size="lg" className="gap-2 font-heading">
            <Shuffle className="w-4 h-4" />
            Start Quiz
          </Button>
        </motion.div>
      </div>
    );
  }

  if (gameState === "finished") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 sm:py-20 pb-24 sm:pb-12">
        <GameResults
          score={score}
          total={questions.length}
          streak={bestStreak}
          onRestart={restart}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 pb-24 sm:pb-12">
      {/* Score bar */}
      <div className="mb-8">
        <ScoreDisplay
          score={score}
          streak={streak}
          totalQuestions={questions.length}
          currentQuestion={currentIndex + 1}
        />
        {/* Progress bar */}
        <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Question */}
      <QuizCard
        key={questions[currentIndex]?.id}
        question={questions[currentIndex]}
        onAnswer={handleAnswer}
        questionNumber={currentIndex + 1}
      />
    </div>
  );
}