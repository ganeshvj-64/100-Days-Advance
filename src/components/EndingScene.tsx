import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const EndingScene = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated heartbeat background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Heart size={30} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center z-10 max-w-3xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-8xl mb-8"
        >
          💖
        </motion.div>

        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-8 text-primary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          100 days to go, My Kiddo
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl text-warm-gray mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          And every one of them is filled with love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <p className="text-lg text-warm-gray">
            Keep smiling, keep shining, keep being you.
          </p>
          <p className="text-lg text-warm-gray">
            You are loved beyond words, cherished beyond measure.
          </p>
          <motion.p
            className="text-xl font-semibold text-primary pt-4"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Until your special day arrives… ✨
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 text-center text-warm-gray"
      >
        <p className="text-sm md:text-base">
          Made with 💻 + ❤️ by your brother, <span className="font-bold text-primary">Shinchan</span>
        </p>
      </motion.footer>
    </section>
  );
};

export default EndingScene;
