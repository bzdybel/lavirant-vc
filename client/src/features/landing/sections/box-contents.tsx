import { motion } from "framer-motion";
import { Package } from "lucide-react";
import { GlowImage } from "@/components/brand/glow-image";
import { FeatureRow } from "@/components/brand/feature-row";
import { sectionIds } from "@/config/site";
import { boxContents } from "../content";
import { AccentHeading } from "./accent-heading";

export function BoxContents() {
  const { title, image, items } = boxContents;

  return (
    <FeatureRow
      id={sectionIds.contents}
      className="gap-20 mb-32 scroll-mt-24"
      media={
        <GlowImage
          variant="soft"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
        >
          <div className="absolute top-6 left-6 bg-navy-light/80 backdrop-blur-sm px-5 py-3 rounded-full border border-gold/20">
            <span className="text-gold font-medium">{image.label}</span>
          </div>
        </GlowImage>
      }
    >
      <div className="relative">
        <AccentHeading>{title}</AccentHeading>
        <ul className="space-y-6">
          {items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center group"
            >
              <div className="mr-4 bg-navy-light p-3 rounded-full border border-gold/30 shadow-lg group-hover:border-gold/50 transition-all duration-300">
                <Package className="h-6 w-6 text-gold" />
              </div>
              <span className="text-lg text-white/90 group-hover:text-white transition-colors">
                {item}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </FeatureRow>
  );
}
