import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 100,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target date to 100 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 100);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-primary flex items-center justify-center gap-3">
          <Sparkles className="animate-pulse" />
          The Countdown
          <Sparkles className="animate-pulse" />
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-3xl p-8 shadow-md"
            >
              <div className="text-5xl md:text-6xl font-bold text-primary mb-2 animate-heartbeat">
                {item.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p 
          className="text-lg md:text-xl text-warm-gray max-w-2xl mx-auto italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          "Each day is a step closer to celebrating you, my favorite person."
        </motion.p>
      </motion.div>
    </section>
  );
};

export default CountdownSection;
