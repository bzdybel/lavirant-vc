import { PageLayout } from "@/components/layout/page-layout";
import { HeroSection } from "@/features/landing/sections/hero-section";
import { GameplaySection } from "@/features/landing/sections/gameplay-section";
import { useScrollToHash } from "@/hooks/use-scroll-to-hash";

export default function Home() {
  useScrollToHash();

  return (
    <PageLayout>
      <HeroSection />
      <GameplaySection />
    </PageLayout>
  );
}
