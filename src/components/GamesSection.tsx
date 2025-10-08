import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import CatchHearts from "./games/CatchHearts";
import GuessWord from "./games/GuessWord";
import PopBalloons from "./games/PopBalloons";

const GamesSection = () => {
  return (
    <section className="min-h-screen px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary text-center flex items-center justify-center gap-3">
          <Gamepad2 />
          Let's Play!
        </h2>
        <p className="text-lg text-warm-gray text-center mb-12 max-w-2xl mx-auto">
          A few fun games made just to see you smile 😊
        </p>

        <div className="grid md:grid-cols-1 gap-8">
          <CatchHearts />
          <GuessWord />
          <PopBalloons />
        </div>
      </motion.div>
    </section>
  );
};

export default GamesSection;
