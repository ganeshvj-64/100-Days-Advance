import { motion } from "framer-motion";
import { Images } from "lucide-react";

const memories = [
  { caption: "Our laughs" },
  { caption: "Our chaos" },
  { caption: "My favorite memories" },
  { caption: "Together always" }
];

const MemoryGallery = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl w-full"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary text-center flex items-center justify-center gap-3">
          <Images />
          Your Gift 
        </h2>
        <p className="text-lg text-warm-gray text-center mb-12">
          Every moment with you is a treasure 📸
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-rose-pink/20 to-lilac/20 shadow-md cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute inset-0 flex items-center justify-center text-6xl">
                💝
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-semibold">{memory.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-warm-gray mt-8 italic"
        >
          (Upload your favorite photos here later! 📷)
        </motion.p>
      </motion.div>
    </section>
  );
};

export default MemoryGallery;
