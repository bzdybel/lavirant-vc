import { cn } from "@/lib/utils";

const LOGO_SRC =
  "https://images.unsplash.com/photo-1606503153255-59d8b2e4739e?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50&q=80";

/** Logo marki: sygnet + nazwa w złotym gradiencie. */
export function Logo({ textClassName }: { textClassName?: string }) {
  return (
    <div className="flex items-center space-x-3">
      <img src={LOGO_SRC} alt="Logo Gry" className="w-12 h-12 rounded-full border-2 border-gold" />
      <span className={cn("font-display font-bold text-gold-gradient", textClassName)}>
        Lavirant
      </span>
    </div>
  );
}
