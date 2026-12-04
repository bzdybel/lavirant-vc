import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface GoldParticlesProps {
  count: number;
  /** Jak wysoko (px) cząsteczka unosi się w cyklu animacji. */
  travel: number;
  /** Maksymalna nieprzezroczystość w szczycie animacji. */
  peakOpacity: number;
  /** Pionowy zakres rozmieszczenia w % wysokości kontenera. */
  verticalRange?: [from: number, to: number];
}

const MIN_OPACITY = 0.1;

/** Dekoracyjne, unoszące się złote cząsteczki. Pozycje losowane raz na montowanie. */
export function GoldParticles({
  count,
  travel,
  peakOpacity,
  verticalRange = [0, 100],
}: GoldParticlesProps) {
  const reduceMotion = useReducedMotion();
  const [from, to] = verticalRange;

  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: from + Math.random() * (to - from),
        left: Math.random() * 100,
        opacity: MIN_OPACITY + Math.random() * (peakOpacity - MIN_OPACITY),
        duration: 5 + Math.random() * 5,
        delay: Math.random() * 5,
      })),
    [count, from, to, peakOpacity],
  );

  return (
    <>
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          aria-hidden
          className="absolute w-1 h-1 rounded-full bg-gold"
          style={{ top: `${particle.top}%`, left: `${particle.left}%`, opacity: particle.opacity }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -travel, 0], opacity: [MIN_OPACITY, peakOpacity, MIN_OPACITY] }
          }
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </>
  );
}
