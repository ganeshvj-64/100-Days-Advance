import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Check, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Confetti from "react-confetti";

interface Question {
  question: string;
  answer: string;
  hint: string;
}

const questions: Question[] = [
  {
    question: "What nickname you gave me ?",
    answer: "shinchan",
    hint: "Boy with red T-shirt 👼"
  },
  {
    question: "Who's your best brother ever-(name)? 😎",
    answer: "ganesh",
    hint: "The person who made this website!"
  },
  {
    question: "What is my favorite color?",
    answer: "blue",
    hint: "Four letters, starts with B ❤️"
  },
  {
    question: "How much you love me out of 100?",
    answer: "100",
    hint: "Make it 100 Plsss! 😉"
  }
];

const GuessWord = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [gameComplete, setGameComplete] = useState(false);

  const handleSubmit = () => {
    const isCorrect = userAnswer.toLowerCase().trim() === questions[currentQuestion].answer.toLowerCase();
    
    setFeedback(isCorrect ? "correct" : "wrong");
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setUserAnswer("");
        setShowHint(false);
        setFeedback(null);
      } else {
        setGameComplete(true);
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setUserAnswer("");
    setScore(0);
    setShowHint(false);
    setFeedback(null);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card rounded-3xl p-6 md:p-8 shadow-lg text-center"
      >
        {score >= 3 && <Confetti recycle={false} numberOfPieces={150} />}
        
        <h3 className="text-2xl font-bold mb-4 text-primary">
          Game Complete! 🎉
        </h3>
        <p className="text-4xl font-bold text-primary mb-4">
          Score: {score}/{questions.length}
        </p>
        <p className="text-lg text-warm-gray mb-6">
          {score === questions.length 
            ? "Perfect! Love You so MUCHHHHHH! 💖" 
            : "You did great! Love You so MUCHHHHHH! 😊"}
        </p>
        <Button onClick={resetGame} className="bg-primary hover:bg-primary/90">
          Play Again
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-3xl p-6 md:p-8 shadow-lg"
    >
      <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
        <Brain />
        Guess the Word
      </h3>

      <div className="mb-4 text-sm font-semibold text-secondary-foreground">
        Question {currentQuestion + 1} of {questions.length} • Score: {score}
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-4"
      >
        <p className="text-lg text-foreground font-medium">
          {questions[currentQuestion].question}
        </p>

        <Input
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && userAnswer && handleSubmit()}
          placeholder="Type your answer..."
          className="text-lg"
          disabled={feedback !== null}
        />

        {showHint && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-secondary-foreground italic"
          >
            💡 Hint: {questions[currentQuestion].hint}
          </motion.p>
        )}

        {feedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex items-center gap-2 justify-center p-4 rounded-2xl ${
              feedback === "correct" 
                ? "bg-green-100 text-green-700" 
                : "bg-red-100 text-red-700"
            }`}
          >
            {feedback === "correct" ? (
              <>
                <Check size={24} />
                <span className="font-semibold">Correct! 🎉</span>
              </>
            ) : (
              <>
                <X size={24} />
                <span className="font-semibold">Try again next time! 💪</span>
              </>
            )}
          </motion.div>
        )}

        <div className="flex gap-3">
          <Button 
            onClick={handleSubmit} 
            disabled={!userAnswer || feedback !== null}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Submit Answer
          </Button>
          {!showHint && feedback === null && (
            <Button 
              onClick={() => setShowHint(true)} 
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              Show Hint
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GuessWord;
