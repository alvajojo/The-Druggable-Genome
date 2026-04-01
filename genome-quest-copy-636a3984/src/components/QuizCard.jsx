import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, ChevronRight, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QuizCard({ question, onAnswer, questionNumber }) {
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const isCorrect = selected === question.correctIndex;
  const hasAnswered = selected !== null;

  const handleSelect = (index) => {
    if (hasAnswered) return;
    setSelected(index);
    setShowExplanation(true);
  };

  const handleNext = () => {
    onAnswer(isCorrect);
    setSelected(null);
    setShowExplanation(false);
  };

  const difficultyLabels = ["", "Beginner", "Intermediate", "Advanced"];
  const difficultyColors = ["", "text-accent", "text-primary", "text-destructive"];

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      {/* Question header */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Question {questionNumber}
        </span>
        <span className={`text-xs font-semibold ${difficultyColors[question.difficulty]}`}>
          {difficultyLabels[question.difficulty]}
        </span>
      </div>

      {/* Question text */}
      <h2 className="text-xl sm:text-2xl font-heading font-semibold leading-snug mb-8">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, idx) => {
          let optionStyle = "bg-card border border-border hover:border-primary/40 hover:bg-primary/5 cursor-pointer";
          
          if (hasAnswered) {
            if (idx === question.correctIndex) {
              optionStyle = "bg-accent/10 border-2 border-accent cursor-default";
            } else if (idx === selected && !isCorrect) {
              optionStyle = "bg-destructive/10 border-2 border-destructive cursor-default";
            } else {
              optionStyle = "bg-muted/50 border border-border opacity-50 cursor-default";
            }
          }

          return (
            <motion.button
              key={idx}
              onClick={() => handleSelect(idx)}
              whileTap={!hasAnswered ? { scale: 0.98 } : {}}
              className={`w-full text-left rounded-xl px-5 py-4 transition-all flex items-center gap-4 ${optionStyle}`}
            >
              <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-heading font-semibold shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-sm sm:text-base font-medium flex-1">{option}</span>
              {hasAnswered && idx === question.correctIndex && (
                <CheckCircle className="w-5 h-5 text-accent shrink-0" />
              )}
              {hasAnswered && idx === selected && !isCorrect && (
                <XCircle className="w-5 h-5 text-destructive shrink-0" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className={`mt-6 rounded-xl p-5 ${isCorrect ? "bg-accent/10 border border-accent/20" : "bg-destructive/5 border border-destructive/20"}`}>
              <div className="flex items-start gap-3">
                <Lightbulb className={`w-5 h-5 shrink-0 mt-0.5 ${isCorrect ? "text-accent" : "text-destructive"}`} />
                <div>
                  <p className={`text-sm font-semibold mb-1 ${isCorrect ? "text-accent" : "text-destructive"}`}>
                    {isCorrect ? "Correct!" : "Not quite!"}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={handleNext} className="gap-2 font-heading">
                Next Question
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}