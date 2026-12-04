import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowImageProps {
  src: string;
  alt: string;
  /** Wymiary pliku — przeglądarka rezerwuje miejsce, zanim obraz się wczyta (brak skoków układu). */
  width: number;
  height: number;
  /** `framed` — mocna ramka i poświata pod zdjęciem; `soft` — delikatna złota poświata. */
  variant?: "framed" | "soft";
  /** Dodatkowe elementy nakładane na zdjęcie (etykiety, odznaki). */
  children?: ReactNode;
}

/** Zdjęcie ze złotą poświatą — wspólny element sekcji obraz/tekst. */
export function GlowImage({
  src,
  alt,
  width,
  height,
  variant = "framed",
  children,
}: GlowImageProps) {
  const framed = variant === "framed";

  return (
    <div className="relative">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={cn(
          "w-full h-auto shadow-2xl",
          framed
            ? "rounded-xl z-10 relative border-2 border-gold/30"
            : "rounded-2xl border border-gold/30",
        )}
      />
      {framed ? (
        <>
          <div className="absolute -inset-0.5 bg-gold opacity-20 blur-lg rounded-xl" />
          <div className="absolute -inset-1 bg-gradient-to-r from-navy-light via-gold to-navy-light opacity-30 blur-xl rounded-xl" />
        </>
      ) : (
        <div className="absolute -inset-1 bg-gold/20 blur-xl rounded-2xl" />
      )}
      {children}
    </div>
  );
}
