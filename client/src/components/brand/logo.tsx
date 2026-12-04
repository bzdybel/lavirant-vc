import { cn } from "@/lib/utils";

/** Logo marki: sygnet + nazwa w złotym gradiencie. */
export function Logo({ textClassName }: { textClassName?: string }) {
  return (
    <div className="flex items-center space-x-3">
      {/* Sygnet jest dekoracyjny — nazwę marki niesie tekst obok. */}
      <img src="/images/logo.svg" alt="" width={48} height={48} className="w-12 h-12" />
      <span className={cn("font-display font-bold text-gold-gradient", textClassName)}>
        Lavirant
      </span>
    </div>
  );
}
