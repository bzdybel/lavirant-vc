import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconPill } from "@/components/brand/icon-pill";
import { checkoutPath, gameFacts, orderCtaLabel } from "@/config/site";
import { hero } from "../content";

const appear = (delay: number, y = 20) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

/** Nagłówek strony: tytuł, opis, fakty o grze i przyciski akcji. */
export function HeroIntro() {
  return (
    <div className="flex flex-col items-center justify-center mb-24">
      <motion.div
        {...appear(0)}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto mb-12"
      >
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          <motion.span className="block" {...appear(0, -20)}>
            {hero.overline}
          </motion.span>
          <motion.span
            className="block text-6xl md:text-7xl lg:text-8xl mt-2 bg-[linear-gradient(135deg,#fad961,#f7971e,#f76b1c)] bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {hero.title}
          </motion.span>
        </h1>

        <motion.p
          className="text-xl md:text-2xl mb-10 text-white/80 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {hero.lead}
        </motion.p>

        <motion.div className="flex flex-wrap justify-center gap-6 mb-12" {...appear(0.8)}>
          {gameFacts.map(({ icon, label }) => (
            <IconPill key={label} icon={icon}>
              {label}
            </IconPill>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          {...appear(1)}
        >
          <Button
            asChild
            variant="gold"
            className="self-center px-8 py-6 h-auto relative overflow-hidden group"
          >
            <Link href={checkoutPath}>
              <span className="relative z-10 flex items-center">
                <span className="mr-2">{orderCtaLabel}</span>
                <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full skew-x-12 group-hover:translate-x-0 transition-transform duration-700 ease-out" />
            </Link>
          </Button>
          <Button
            variant="outline"
            className="bg-transparent border-2 border-gold text-gold hover:bg-gold/10 px-8 py-6 h-auto rounded-full"
          >
            <span className="mr-2">{hero.videoCtaLabel}</span>
            <Play className="h-5 w-5" fill="currentColor" strokeWidth={0} />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
