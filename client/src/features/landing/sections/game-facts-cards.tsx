import { motion } from "framer-motion";
import { gameFacts } from "@/config/site";

/** Karty z podstawowymi faktami o grze (liczba graczy, czas, wiek). */
export function GameFactsCards() {
  return (
    <motion.div
      className="mb-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {gameFacts.map(({ icon: Icon, label, description }, index) => (
          <motion.div
            key={label}
            className="bg-navy-light/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20 shadow-xl group hover:border-gold/40 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="flex items-center justify-center">
              <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mb-6 border border-gold/30 shadow-lg group-hover:border-gold/60 transition-all duration-300">
                <Icon className="h-10 w-10 text-gold" />
              </div>
            </div>
            <h3 className="font-display text-xl text-center font-bold text-white mb-2 group-hover:text-gold transition-colors">
              {label}
            </h3>
            <p className="text-white/70 text-center">{description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
