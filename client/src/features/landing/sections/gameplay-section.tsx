import { motion } from "framer-motion";
import { GoldParticles } from "@/components/brand/gold-particles";
import { fadeInUp } from "@/lib/motion";
import { gameplay } from "../content";
import { BoxContents } from "./box-contents";
import { GameplaySteps } from "./gameplay-steps";
import { GameFactsCards } from "./game-facts-cards";

const accentLine =
  "absolute left-4 right-4 h-[1px] bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0";

/** Sekcja „Rozgrywka i Zawartość”: zawartość pudełka, przebieg gry, fakty. */
export function GameplaySection() {
  return (
    <section className="py-24 md:py-36 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GoldParticles count={15} travel={40} peakOpacity={0.4} />
        <div className={`${accentLine} top-0`} />
        <div className={`${accentLine} bottom-0`} />
        <div className="absolute inset-0 opacity-20 bg-leather" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div className="text-center mb-20" {...fadeInUp(0, 0.6)}>
          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold mb-6 inline-block text-gold-gradient"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {gameplay.title}
          </motion.h2>
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {gameplay.lead}
          </motion.p>
        </motion.div>

        <BoxContents />
        <GameplaySteps />
        <GameFactsCards />
      </div>
    </section>
  );
}
