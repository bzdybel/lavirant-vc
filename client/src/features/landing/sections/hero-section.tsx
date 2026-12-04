import { GoldParticles } from "@/components/brand/gold-particles";
import { HeroIntro } from "./hero-intro";
import { AboutFeatures } from "./about-features";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-navy via-navy-mid to-navy text-white overflow-hidden min-h-[100vh] pt-32 pb-16">
      <div className="absolute inset-0 overflow-hidden">
        <GoldParticles count={20} travel={30} peakOpacity={0.5} />
        <div className="absolute inset-0 bg-leather opacity-30" />
        <div className="absolute inset-0 bg-gradient-radial from-navy-light/0 to-navy opacity-70" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <HeroIntro />
        <AboutFeatures />
      </div>
    </section>
  );
}
