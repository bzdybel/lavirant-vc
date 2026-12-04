import { motion } from "framer-motion";
import {
  ArrowRight,
  Package,
  Users,
  MessageSquare,
  Vote,
  Clock,
  Award,
  ChevronRight,
} from "lucide-react";
import { GoldParticles } from "@/components/brand/gold-particles";
import { GlowImage } from "@/components/brand/glow-image";
import { slideIn } from "@/lib/motion";

export default function HowToPlay() {
  return (
    <section id="jak-grać" className="py-24 md:py-36 bg-navy text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gold particles */}
        <GoldParticles count={15} travel={40} peakOpacity={0.4} />

        {/* Gold accent lines */}
        <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0"></div>
        <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0"></div>

        {/* Background texture */}
        <div className="absolute inset-0 opacity-20 bg-leather"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold mb-6 inline-block text-gold-gradient"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Rozgrywka i Zawartość
          </motion.h2>
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Lavirant to gra o przekonywaniu, strategii i umiejętności przewidywania zachowań innych
            graczy
          </motion.p>
        </motion.div>

        {/* First row: Zawartość pudełka - image on left, list on right */}
        <div className="flex flex-col lg:flex-row items-center gap-20 mb-32">
          <motion.div className="lg:w-1/2 relative" {...slideIn("left")}>
            <GlowImage
              variant="soft"
              src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80"
              alt="Pudełko gry Lavirant"
            >
              {/* Etykiety na zdjęciu */}
              <div className="absolute top-6 left-6 bg-navy-light/80 backdrop-blur-sm px-5 py-3 rounded-full border border-gold/20">
                <span className="text-gold font-medium">Zawartość pudełka</span>
              </div>
            </GlowImage>
          </motion.div>

          <motion.div className="lg:w-1/2" {...slideIn("right", 0.2)}>
            <div className="relative">
              <motion.h3 className="font-display text-3xl font-bold mb-10 inline-block text-gold-gradient">
                Zawartość Pudełka
              </motion.h3>

              {/* Gold accent line */}
              <div className="absolute -top-1 left-0 w-24 h-[2px] bg-gold"></div>

              <ul className="space-y-6">
                {[
                  { text: "Plansza do gry", icon: <Package className="h-6 w-6 text-gold" /> },
                  { text: "30 kart nagrody", icon: <Package className="h-6 w-6 text-gold" /> },
                  {
                    text: "30 kart kary indywidualnej",
                    icon: <Package className="h-6 w-6 text-gold" />,
                  },
                  {
                    text: "15 kart kary grupowej",
                    icon: <Package className="h-6 w-6 text-gold" />,
                  },
                  { text: "9 pionków do gry", icon: <Package className="h-6 w-6 text-gold" /> },
                  {
                    text: "8 tablic na odpowiedzi",
                    icon: <Package className="h-6 w-6 text-gold" />,
                  },
                  { text: "Karta odpowiedzi", icon: <Package className="h-6 w-6 text-gold" /> },
                  { text: "8 markerów z gąbką", icon: <Package className="h-6 w-6 text-gold" /> },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center group"
                  >
                    <div className="mr-4 bg-navy-light p-3 rounded-full border border-gold/30 shadow-lg group-hover:border-gold/50 transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="text-lg text-white/90 group-hover:text-white transition-colors">
                      {item.text}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Second row: Jak przebiega rozgrywka - text on left, image on right */}
        <div className="flex flex-col lg:flex-row items-center gap-20 mb-32">
          <motion.div className="lg:w-1/2 order-2 lg:order-1" {...slideIn("left")}>
            <div className="relative">
              <motion.h3 className="font-display text-3xl font-bold mb-10 inline-block text-gold-gradient">
                Jak Przebiega Rozgrywka
              </motion.h3>

              {/* Gold accent line */}
              <div className="absolute -top-1 left-0 w-24 h-[2px] bg-gold"></div>

              <ul className="space-y-8">
                {[
                  {
                    title: "Przygotowanie",
                    description:
                      "Gracze otrzymują pionki i tablice, a następnie rozstawiają się na planszy.",
                    icon: <Users className="h-6 w-6 text-gold" />,
                  },
                  {
                    title: "Dyskusja",
                    description:
                      "Uczestnicy dyskutują na wylosowany temat, starając się przekonać innych do swoich racji.",
                    icon: <MessageSquare className="h-6 w-6 text-gold" />,
                  },
                  {
                    title: "Głosowanie",
                    description:
                      "Każdy gracz tajnie głosuje, przewidując wybory pozostałych uczestników.",
                    icon: <Vote className="h-6 w-6 text-gold" />,
                  },
                  {
                    title: "Wyniki i Ruch",
                    description:
                      "Po zliczeniu głosów gracze otrzymują punkty i przesuwają pionki w kierunku mety.",
                    icon: <ArrowRight className="h-6 w-6 text-gold" />,
                  },
                ].map((step, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="flex items-center mb-2">
                      <div className="mr-4 bg-navy-light p-3 rounded-full border border-gold/30 shadow-lg group-hover:border-gold/50 transition-all duration-300">
                        {step.icon}
                      </div>
                      <span className="text-xl font-bold text-white group-hover:text-gold transition-colors">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-white/80 pl-16">{step.description}</p>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 pl-16 text-white/60 flex items-center">
                <ChevronRight className="h-4 w-4 mr-2 text-gold" />
                <span>Celem gry jest dotarcie do mety jako pierwszy!</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="lg:w-1/2 order-1 lg:order-2" {...slideIn("right", 0.2)}>
            <GlowImage
              variant="soft"
              src="https://images.unsplash.com/photo-1582921017967-79d1cb6702ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80"
              alt="Gracze przy stole"
            ></GlowImage>
          </motion.div>
        </div>

        {/* Dodatkowe informacje - pływające karty */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "5-8 Graczy",
                description: "Idealna rozgrywka z przyjaciółmi i rodziną",
                icon: <Users className="h-10 w-10 text-gold" />,
              },
              {
                title: "45 minut",
                description: "Szybka i dynamiczna rozgrywka",
                icon: <Clock className="h-10 w-10 text-gold" />,
              },
              {
                title: "Od 13 lat",
                description: "Dla nastolatków i dorosłych",
                icon: <Award className="h-10 w-10 text-gold" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-navy-light/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20 shadow-xl group hover:border-gold/40 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mb-6 border border-gold/30 shadow-lg group-hover:border-gold/60 transition-all duration-300">
                    {item.icon}
                  </div>
                </div>
                <h3 className="font-display text-xl text-center font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/70 text-center">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
