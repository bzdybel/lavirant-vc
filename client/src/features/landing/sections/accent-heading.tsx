import type { ReactNode } from "react";

/** Nagłówek podsekcji ze złotą kreską nad nim. Rodzic musi mieć `position: relative`. */
export function AccentHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <h3 className="font-display text-3xl font-bold mb-10 inline-block text-gold-gradient">
        {children}
      </h3>
      <div className="absolute -top-1 left-0 w-24 h-[2px] bg-gold" />
    </>
  );
}
