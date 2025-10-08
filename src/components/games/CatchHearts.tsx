import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trophy } from "lucide-react";
import { Button } from "../ui/button";
import Confetti from "react-confetti";

interface FallingHeart {
  id: number;
  x: number;
  speed: number;
  y: number;
}

const CatchHearts = () => {
  const [score, setScore] = useState(0);
  const [basketPosition, setBasketPosition] = useState(50);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [gameTime, setGameTime] = useState(30);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const heartIdRef = useRef(0);

  useEffect(() => {
    if (!isPlaying) return;

    const heartInterval = setInterval(() => {
      setHearts(prev => [...prev, {
        id: heartIdRef.current++,
        x: Math.random() * 90,
        speed: Math.random() * 2 + 2,
        y: 0
      }]);
    }, 800);

    const timeInterval = setInterval(() => {
      setGameTime(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          if (score >= 10) setShowConfetti(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(heartInterval);
      clearInterval(timeInterval);
    };
  }, [isPlaying, score]);

  useEffect(() => {
    if (!isPlaying) return;

    const moveInterval = setInterval(() => {
      setHearts(prev => {
        return prev.map(heart => ({
          ...heart,
          y: heart.y + heart.speed
        })).filter(heart => {
          // Check if heart reached the bottom area where basket is
          if (heart.y >= 85) {
            // Check collision with basket
            if (Math.abs(heart.x - basketPosition) < 10) {
              setScore(s => s + 1);
              return false; // Remove caught heart
            }
            // Remove hearts that passed the basket
            if (heart.y > 95) {
              return false;
            }
          }
          return true;
        });
      });
    }, 50);

    return () => clearInterval(moveInterval);
  }, [isPlaying, basketPosition]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!gameAreaRef.current || !isPlaying) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketPosition(Math.max(5, Math.min(95, x)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!gameAreaRef.current || !isPlaying) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setBasketPosition(Math.max(5, Math.min(95, x)));
  };

  const startGame = () => {
    setScore(0);
    setHearts([]);
    setIsPlaying(true);
    setShowConfetti(false);
    setGameTime(30);
    heartIdRef.current = 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-3xl p-6 md:p-8 shadow-lg"
    >
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
      
      <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
        <Heart fill="currentColor" />
        Catch the Hearts
      </h3>
      
      <div className="mb-4 flex justify-between items-center">
        <div className="text-lg font-semibold text-primary">
          Score: {score}
        </div>
        <div className="text-lg font-semibold text-secondary-foreground">
          Time: {gameTime}s
        </div>
      </div>

      <div
        ref={gameAreaRef}
        className="relative bg-gradient-to-b from-soft-pink to-warm-cream rounded-2xl overflow-hidden cursor-none"
        style={{ height: "400px" }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Trophy className="text-primary mb-4" size={64} />
            {score > 0 && (
              <p className="text-2xl font-bold text-primary mb-4">
                Final Score: {score} ❤️
              </p>
            )}
            <p className="text-warm-gray mb-4 text-center px-4">
              Move your mouse or finger to catch falling hearts!
            </p>
            <Button onClick={startGame} className="bg-primary hover:bg-primary/90">
              {score > 0 ? "Play Again" : "Start Game"}
            </Button>
          </div>
        ) : (
          <>
            <AnimatePresence>
              {hearts.map((heart) => (
                <motion.div
                  key={heart.id}
                  className="absolute text-primary"
                  style={{ 
                    left: `${heart.x}%`, 
                    top: `${heart.y}%`,
                    transform: 'translateX(-50%)'
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                >
                  <Heart size={32} fill="currentColor" />
                </motion.div>
              ))}
            </AnimatePresence>

            <motion.div
              className="absolute bottom-4 text-6xl"
              style={{ left: `${basketPosition}%`, x: "-50%" }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3, repeat: Infinity }}
            >
              🧺
            </motion.div>
          </>
        )}
      </div>

      {isPlaying && (
        <p className="text-center text-primary mt-4 font-semibold animate-pulse">
          You caught my love! 💕
        </p>
      )}
    </motion.div>
  );
};

export default CatchHearts;
