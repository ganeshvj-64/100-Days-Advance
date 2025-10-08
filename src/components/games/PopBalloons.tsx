import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "../ui/button";

interface Balloon {
  id: number;
  x: number;
  y: number;
  color: string;
  message: string;
}

const messages = [
  "Love you! 💖",
  "Stay happy always 😊",
  "You're the best! ⭐",
  "Keep smiling 😄",
  "You're amazing! ✨",
  "Never change 🌟",
  "You're special 💫",
  "My favorite person 💕"
];

const colors = [
  "from-pink-300 to-pink-400",
  "from-purple-300 to-purple-400",
  "from-rose-300 to-rose-400",
  "from-fuchsia-300 to-fuchsia-400"
];

const PopBalloons = () => {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [poppedMessages, setPoppedMessages] = useState<{id: number, message: string, x: number, y: number}[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  const generateBalloon = (id: number): Balloon => ({
    id,
    x: Math.random() * 80 + 10,
    y: 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    message: messages[Math.floor(Math.random() * messages.length)]
  });

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setPoppedMessages([]);
    const initialBalloons = Array.from({ length: 8 }, (_, i) => generateBalloon(i));
    setBalloons(initialBalloons);
  };

  const popBalloon = (balloon: Balloon, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPoppedMessages(prev => [...prev, {
      id: Date.now(),
      message: balloon.message,
      x: rect.left + rect.width / 2,
      y: rect.top
    }]);
    
    setBalloons(prev => prev.filter(b => b.id !== balloon.id));
    setScore(s => s + 1);

    // Remove message after animation
    setTimeout(() => {
      setPoppedMessages(prev => prev.slice(1));
    }, 2000);
  };

  useEffect(() => {
    if (!isPlaying || balloons.length === 0) return;

    const interval = setInterval(() => {
      setBalloons(prev => 
        prev.map(balloon => ({
          ...balloon,
          y: balloon.y - 1.5
        })).filter(b => b.y > -10)
      );
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, balloons]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-3xl p-6 md:p-8 shadow-lg"
    >
      <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
        <Sparkles />
        Pop the Balloons
      </h3>

      <div className="mb-4 text-lg font-semibold text-primary">
        Balloons Popped: {score}
      </div>

      <div className="relative bg-gradient-to-b from-blue-50 to-pink-50 rounded-2xl overflow-hidden" style={{ height: "400px" }}>
        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-warm-gray mb-4 text-center px-4">
              Pop the balloons to reveal sweet messages! 🎈
            </p>
            <Button onClick={startGame} className="bg-primary hover:bg-primary/90">
              Start Popping
            </Button>
          </div>
        ) : (
          <>
            {balloons.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-2xl font-bold text-primary mb-4">
                  All Done! 🎉
                </p>
                <p className="text-warm-gray mb-4">
                  You popped {score} balloons!
                </p>
                <Button onClick={startGame} className="bg-primary hover:bg-primary/90">
                  Play Again
                </Button>
              </div>
            ) : (
              <AnimatePresence>
                {balloons.map((balloon) => (
                  <motion.div
                    key={balloon.id}
                    className="absolute cursor-pointer"
                    style={{ 
                      left: `${balloon.x}%`,
                      bottom: `${balloon.y}%`,
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, y: [0, -5, 0] }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ 
                      y: { duration: 2, repeat: Infinity }
                    }}
                    onClick={(e) => popBalloon(balloon, e)}
                  >
                    <div className={`w-16 h-20 bg-gradient-to-b ${balloon.color} rounded-full relative`}>
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-400" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </>
        )}
      </div>

      {/* Floating messages */}
      <AnimatePresence>
        {poppedMessages.map((msg) => (
          <motion.div
            key={msg.id}
            className="fixed text-2xl font-bold text-primary pointer-events-none z-50"
            style={{ 
              left: msg.x,
              top: msg.y,
            }}
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 0, y: -100, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
          >
            {msg.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default PopBalloons;
