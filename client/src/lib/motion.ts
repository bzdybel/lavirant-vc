import type { MotionProps } from "framer-motion";

// Wspólne presety animacji wejścia — spread na elemencie `motion.*`: <motion.div {...fadeInUp()} />

/** Wjazd z boku przy przewinięciu do elementu (sekcje obraz/tekst). */
export const slideIn = (from: "left" | "right", delay = 0): MotionProps => ({
  initial: { opacity: 0, x: from === "left" ? -50 : 50 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.8, delay },
  viewport: { once: true, margin: "-100px" },
});

/** Pojawienie się z dołu przy przewinięciu do elementu. */
export const fadeInUp = (delay = 0, duration = 0.5): MotionProps => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration, delay },
  viewport: { once: true },
});

/** Sprężysty efekt hover dla linków i przycisków. */
export const hoverSpring = { type: "spring", stiffness: 400, damping: 10 } as const;
