import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { GlowImage } from "@/components/brand/glow-image";
import { FeatureRow } from "@/components/brand/feature-row";
import { sectionIds } from "@/config/site";
import { gameplaySteps } from "../content";
import { AccentHeading } from "./accent-heading";

export function GameplaySteps() {
  const { title, image, steps, goal } = gameplaySteps;

  return (
    <FeatureRow
      id={sectionIds.howToPlay}
      mediaSide="right"
      mobileFirst="media"
      className="gap-20 mb-32 scroll-mt-24"
      media={
        <GlowImage
          variant="soft"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        />
      }
    >
      <div className="relative">
        <AccentHeading>{title}</AccentHeading>
        <ol className="space-y-8">
          {steps.map(({ icon: Icon, title, description }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="flex items-center mb-2">
                <div className="mr-4 bg-navy-light p-3 rounded-full border border-gold/30 shadow-lg group-hover:border-gold/50 transition-all duration-300">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <span className="text-xl font-bold text-white group-hover:text-gold transition-colors">
                  {title}
                </span>
              </div>
              <p className="text-white/80 pl-16">{description}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-8 pl-16 text-white/60 flex items-center">
          <ChevronRight className="h-4 w-4 mr-2 text-gold" />
          <span>{goal}</span>
        </div>
      </div>
    </FeatureRow>
  );
}
