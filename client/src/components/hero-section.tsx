import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Users, Clock, ArrowRight, Award, MessageCircle } from "lucide-react";
import { GoldParticles } from "@/components/brand/gold-particles";
import { IconPill } from "@/components/brand/icon-pill";
import { GlowImage } from "@/components/brand/glow-image";
import { slideIn } from "@/lib/motion";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-navy via-navy-mid to-navy text-white overflow-hidden min-h-[100vh] pt-32 pb-16">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gold particles */}
        <GoldParticles count={20} travel={30} peakOpacity={0.5} />

        {/* Background pattern */}
        <div className="absolute inset-0 bg-leather opacity-30"></div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-navy-light/0 to-navy opacity-70"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero main section */}
        <div className="flex flex-col items-center justify-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-12"
          >
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Odkryj
              </motion.span>
              <motion.span
                className="block text-6xl md:text-7xl lg:text-8xl mt-2 bg-[linear-gradient(135deg,#fad961,#f7971e,#f76b1c)] bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                Lavirant
              </motion.span>
            </h1>

            <motion.p
              className="text-xl md:text-2xl mb-10 text-white/80 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Wciągająca gra towarzyska, w której dyskusja, przekonywanie i strategiczne głosowanie
              decydują o Twoim zwycięstwie
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-6 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <IconPill icon={Users}>5-8 graczy</IconPill>
              <IconPill icon={Clock}>Około 45 minut</IconPill>
              <IconPill icon={Award}>Od 13 lat</IconPill>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <Link href="/checkout">
                <Button variant="gold" className="px-8 py-6 h-auto relative overflow-hidden group">
                  <span className="relative z-10 flex items-center">
                    <span className="mr-2">Zamów teraz</span>
                    <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full skew-x-12 group-hover:translate-x-0 transition-transform duration-700 ease-out"></span>
                </Button>
              </Link>
              <Button
                variant="outline"
                className="bg-transparent border-2 border-gold text-gold hover:bg-gold/10 px-8 py-6 h-auto rounded-full"
              >
                <span className="mr-2">Zobacz film</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* First feature section - image left, text right */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <motion.div className="lg:w-1/2 order-2 lg:order-1" {...slideIn("left")}>
            <GlowImage
              src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
              alt="Gra planszowa Lavirant"
            >
              {/* Badge */}
              <div className="absolute -bottom-5 -right-5 bg-gold text-navy font-bold py-3 px-6 rounded-full shadow-lg transform rotate-[-3deg]">
                Nowość 2025!
              </div>
            </GlowImage>
          </motion.div>

          <motion.div
            className="lg:w-1/2 order-1 lg:order-2 text-center lg:text-left"
            {...slideIn("right", 0.2)}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-gold-gradient">
              Przekonuj i Argumentuj
            </h2>
            <p className="text-xl mb-6 text-white/80 leading-relaxed">
              Lavirant to nie tylko plansza i pionki. To przede wszystkim dynamiczna gra, w której
              liczy się siła Twoich argumentów i umiejętność przekonywania innych graczy.
            </p>
            <p className="text-xl mb-8 text-white/80 leading-relaxed">
              Dyskutuj na różnorodne tematy, odkrywaj strategie i przekonaj innych do swoich racji,
              aby zdobyć przewagę na planszy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <IconPill icon={MessageCircle}>Dynamiczne dyskusje</IconPill>
              <IconPill icon={Award}>Zajmująca rozgrywka</IconPill>
            </div>
          </motion.div>
        </div>

        {/* Second feature section - text left, image right */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div className="lg:w-1/2 text-center lg:text-left" {...slideIn("left")}>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-gold-gradient">
              Tajne Głosowanie i Strategia
            </h2>
            <p className="text-xl mb-6 text-white/80 leading-relaxed">
              Po zakończeniu dyskusji, następuje faza tajnego głosowania. Każda decyzja ma
              znaczenie, a Twoja umiejętność przewidywania i wpływania na wybory innych graczy
              decyduje o Twoim sukcesie.
            </p>
            <p className="text-xl mb-8 text-white/80 leading-relaxed">
              Dopiero po zliczeniu głosów odkryjesz, kto był po Twojej stronie, a kto przeciwko
              Tobie. Zdobywaj punkty za poprawne przewidywania i przesuwaj się w kierunku mety!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <IconPill icon={Users}>Tajne głosowania</IconPill>
              <IconPill icon={Award}>Strategiczne wybory</IconPill>
            </div>
          </motion.div>

          <motion.div className="lg:w-1/2" {...slideIn("right", 0.2)}>
            <GlowImage
              src="https://images.unsplash.com/photo-1582921017967-79d1cb6702ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800&q=80"
              alt="Gracze przy stole"
            ></GlowImage>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
