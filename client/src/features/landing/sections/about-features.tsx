import { GlowImage } from "@/components/brand/glow-image";
import { IconPill } from "@/components/brand/icon-pill";
import { FeatureRow } from "@/components/brand/feature-row";
import { sectionIds } from "@/config/site";
import { features, type Feature } from "../content";

function FeatureText({ title, paragraphs, highlights }: Feature) {
  return (
    <>
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-gold-gradient">
        {title}
      </h2>
      {paragraphs.map((text, i) => (
        <p
          key={i}
          className={`text-xl text-white/80 leading-relaxed ${i === paragraphs.length - 1 ? "mb-8" : "mb-6"}`}
        >
          {text}
        </p>
      ))}
      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        {highlights.map(({ icon, label }) => (
          <IconPill key={label} icon={icon}>
            {label}
          </IconPill>
        ))}
      </div>
    </>
  );
}

/** Sekcja „O grze”: naprzemienne bloki obraz + tekst. */
export function AboutFeatures() {
  return (
    <div id={sectionIds.about} className="scroll-mt-24">
      {features.map((feature, i) => (
        <FeatureRow
          key={feature.title}
          mediaSide={i % 2 === 0 ? "left" : "right"}
          mobileFirst="content"
          className={i < features.length - 1 ? "gap-16 mb-32" : "gap-16"}
          contentClassName="text-center lg:text-left"
          media={
            <GlowImage
              src={feature.image.src}
              alt={feature.image.alt}
              width={feature.image.width}
              height={feature.image.height}
            >
              {feature.image.badge && (
                <div className="absolute -bottom-5 -right-5 bg-gold text-navy font-bold py-3 px-6 rounded-full shadow-lg transform rotate-[-3deg]">
                  {feature.image.badge}
                </div>
              )}
            </GlowImage>
          }
        >
          <FeatureText {...feature} />
        </FeatureRow>
      ))}
    </div>
  );
}
