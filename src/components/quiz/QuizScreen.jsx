import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { questions } from "@/lib/profileData";

export default function QuizScreen({ onComplete, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [direction, setDirection] = useState(1);
  const [selected, setSelected] = useState(null);

  const progress = ((currentIndex) / questions.length) * 100;
  const question = questions[currentIndex];

  const handleSelect = (letter) => {
    setSelected(letter);
    setTimeout(() => {
      const newAnswers = [...answers, letter];
      setDirection(1);
      setSelected(null);
      if (newAnswers.length === questions.length) {
        onComplete(newAnswers);
      } else {
        setAnswers(newAnswers);
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      onBack();
    } else {
      setDirection(-1);
      setAnswers(answers.slice(0, -1));
      setCurrentIndex(currentIndex - 1);
    }
  };

  const profileColors = {
    I: "hover:border-indigo-400 hover:bg-indigo-50 selected:border-indigo-500 selected:bg-indigo-50",
    C: "hover:border-amber-400 hover:bg-amber-50",
    O: "hover:border-slate-400 hover:bg-slate-50",
    A: "hover:border-rose-400 hover:bg-rose-50",
  };

  const selectedColors = {
    I: "border-indigo-400 bg-indigo-50 text-indigo-700",
    C: "border-amber-400 bg-amber-50 text-amber-700",
    O: "border-slate-400 bg-slate-100 text-slate-700",
    A: "border-rose-400 bg-rose-50 text-rose-700",
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              <ChevronLeft size={18} />
              Voltar
            </button>
            <span className="text-sm font-medium text-muted-foreground">
              {currentIndex + 1} <span className="text-border">/</span> {questions.length}
            </span>
            <span className="text-sm font-semibold text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600"
              initial={{ width: `${progress}%` }}
              animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-tight">
                {question.question}
              </h2>

              <div className="space-y-3">
                {question.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelect(option.letter)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group
                      ${selected === option.letter
                        ? selectedColors[option.letter]
                        : "border-border bg-card hover:shadow-sm"
                      }
                      ${selected && selected !== option.letter ? "opacity-50" : ""}
                    `}
                  >
                    <span className="text-base md:text-lg font-medium leading-relaxed pr-4">
                      {option.text}
                    </span>
                    <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all
                      ${selected === option.letter
                        ? "border-current bg-current"
                        : "border-border group-hover:border-current"
                      }`}
                    >
                      {selected === option.letter && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}