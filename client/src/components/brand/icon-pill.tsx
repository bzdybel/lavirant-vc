import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Zaokrąglona „pigułka” z ikoną — krótkie fakty o grze (liczba graczy, czas itp.). */
export function IconPill({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex items-center bg-navy-light/60 px-5 py-3 rounded-full border border-gold/20">
      <Icon className="mr-2 h-5 w-5 text-gold" />
      <span className="text-white">{children}</span>
    </div>
  );
}
