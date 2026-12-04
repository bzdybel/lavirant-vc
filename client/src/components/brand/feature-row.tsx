import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { slideIn } from "@/lib/motion";

interface FeatureRowProps {
  media: ReactNode;
  children: ReactNode;
  /** Po której stronie (od `lg`) stoi obraz. */
  mediaSide?: "left" | "right";
  /** Co jest pierwsze na wąskim ekranie, gdy kolumny układają się w pionie. */
  mobileFirst?: "media" | "content";
  id?: string;
  className?: string;
  contentClassName?: string;
}

/** Dwie kolumny „obraz + treść” wjeżdżające z boków; na mobile układane jedna pod drugą. */
export function FeatureRow({
  media,
  children,
  mediaSide = "left",
  mobileFirst = "media",
  id,
  className,
  contentClassName,
}: FeatureRowProps) {
  const mediaOnLeft = mediaSide === "left";
  const [left, right] = mediaOnLeft ? [media, children] : [children, media];
  // Domyślnie kolejność na mobile = kolejność w DOM (lewa kolumna pierwsza).
  const leftIsMobileFirst = (mobileFirst === "media") === mediaOnLeft;
  const swap = !leftIsMobileFirst;

  return (
    <div id={id} className={cn("flex flex-col lg:flex-row items-center", className)}>
      <motion.div
        className={cn("lg:w-1/2", swap && "order-2 lg:order-1", !mediaOnLeft && contentClassName)}
        {...slideIn("left")}
      >
        {left}
      </motion.div>
      <motion.div
        className={cn("lg:w-1/2", swap && "order-1 lg:order-2", mediaOnLeft && contentClassName)}
        {...slideIn("right", 0.2)}
      >
        {right}
      </motion.div>
    </div>
  );
}
