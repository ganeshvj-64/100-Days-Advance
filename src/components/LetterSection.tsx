import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const LetterSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl w-full"
      >
        <motion.div 
          className="flex items-center justify-center mb-8"
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Mail size={48} className="text-primary" />
        </motion.div>

        <motion.div
          className="bg-card rounded-3xl p-8 md:p-12 shadow-lg"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary text-center">
            A Letter For You 💌
          </h2>

          <div className="space-y-6 text-lg leading-relaxed text-foreground">
            <p className="text-warm-gray">
              Hey my little Princess,
            </p>

            <p>
             I love you so much — more than you could ever imagine ❤🫂.
I don’t know how you celebrated your birthdays before, but I promise you this — if I ever get even a 1% chance to meet you on your special day, I’ll make it unforgettable for you.
            </p>

            <p>
              Even though I’m far away, my love for you isn’t distant — it’s always around you, protecting and caring for you 💫.
Your birthday is still 100 days away, but I’m already counting down and waiting for that beautiful day with a big smile 😁❤
</p>

            <p>
             You’ll always be my Forever Bestest Friend ♾💎❤
 </p>

            <p className="italic">
             You are my World so always Keep shining, keep smiling, and know that you are loved beyond measure by Your Anna ❤.
            </p>

            <motion.p 
              className="text-right text-primary font-semibold pt-6"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              — With all love,Your Shinchan ❤ 💫
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default LetterSection;
