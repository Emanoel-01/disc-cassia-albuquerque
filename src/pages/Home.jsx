import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/quiz/IntroScreen";
import QuizScreen from "@/components/quiz/QuizScreen";
import ResultScreen from "@/components/results/ResultScreen";
import { calculateResults } from "@/lib/profileData";

export default function Home() {
  const [step, setStep] = useState("intro"); // intro | quiz | result
  const [results, setResults] = useState(null);

  const handleStart = () => setStep("quiz");

  const handleComplete = (answers) => {
    setResults(calculateResults(answers));
    setStep("result");
  };

  const handleRestart = () => {
    setResults(null);
    setStep("intro");
  };

  return (
    <div className="font-inter min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {step === "intro" && (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <IntroScreen onStart={handleStart} />
          </motion.div>
        )}
        {step === "quiz" && (
          <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <QuizScreen onComplete={handleComplete} onBack={() => setStep("intro")} />
          </motion.div>
        )}
        {step === "result" && results && (
          <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ResultScreen results={results} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}