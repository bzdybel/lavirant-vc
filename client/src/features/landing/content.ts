import type { LucideIcon } from "lucide-react";
import { ArrowRight, Award, MessageCircle, MessageSquare, Users, Vote } from "lucide-react";

/** Treść sekcji strony głównej. Komponenty sekcji tylko ją renderują. */

const unsplash = (photoId: string, width: number, height: number) =>
  `https://images.unsplash.com/photo-${photoId}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${width}&h=${height}&q=80`;

const BOX_PHOTO = "1610890716171-6b1bb98ffd09";
const TABLE_PHOTO = "1582921017967-79d1cb6702ee";

export const hero = {
  overline: "Odkryj",
  title: "Lavirant",
  lead: "Wciągająca gra towarzyska, w której dyskusja, przekonywanie i strategiczne głosowanie decydują o Twoim zwycięstwie",
  videoCtaLabel: "Zobacz film",
};

export interface Feature {
  title: string;
  paragraphs: string[];
  highlights: { icon: LucideIcon; label: string }[];
  image: { src: string; alt: string; badge?: string };
}

/** Naprzemienne bloki „obraz + tekst” pod hero (sekcja „O grze”). */
export const features: Feature[] = [
  {
    title: "Przekonuj i Argumentuj",
    paragraphs: [
      "Lavirant to nie tylko plansza i pionki. To przede wszystkim dynamiczna gra, w której liczy się siła Twoich argumentów i umiejętność przekonywania innych graczy.",
      "Dyskutuj na różnorodne tematy, odkrywaj strategie i przekonaj innych do swoich racji, aby zdobyć przewagę na planszy.",
    ],
    highlights: [
      { icon: MessageCircle, label: "Dynamiczne dyskusje" },
      { icon: Award, label: "Zajmująca rozgrywka" },
    ],
    image: {
      src: unsplash(BOX_PHOTO, 1200, 800),
      alt: "Gra planszowa Lavirant",
      badge: "Nowość 2025!",
    },
  },
  {
    title: "Tajne Głosowanie i Strategia",
    paragraphs: [
      "Po zakończeniu dyskusji, następuje faza tajnego głosowania. Każda decyzja ma znaczenie, a Twoja umiejętność przewidywania i wpływania na wybory innych graczy decyduje o Twoim sukcesie.",
      "Dopiero po zliczeniu głosów odkryjesz, kto był po Twojej stronie, a kto przeciwko Tobie. Zdobywaj punkty za poprawne przewidywania i przesuwaj się w kierunku mety!",
    ],
    highlights: [
      { icon: Users, label: "Tajne głosowania" },
      { icon: Award, label: "Strategiczne wybory" },
    ],
    image: { src: unsplash(TABLE_PHOTO, 1200, 800), alt: "Gracze przy stole" },
  },
];

export const gameplay = {
  title: "Rozgrywka i Zawartość",
  lead: "Lavirant to gra o przekonywaniu, strategii i umiejętności przewidywania zachowań innych graczy",
};

export const boxContents = {
  title: "Zawartość Pudełka",
  image: {
    src: unsplash(BOX_PHOTO, 800, 800),
    alt: "Pudełko gry Lavirant",
    label: "Zawartość pudełka",
  },
  items: [
    "Plansza do gry",
    "30 kart nagrody",
    "30 kart kary indywidualnej",
    "15 kart kary grupowej",
    "9 pionków do gry",
    "8 tablic na odpowiedzi",
    "Karta odpowiedzi",
    "8 markerów z gąbką",
  ],
};

export const gameplaySteps = {
  title: "Jak Przebiega Rozgrywka",
  image: { src: unsplash(TABLE_PHOTO, 800, 800), alt: "Gracze przy stole" },
  goal: "Celem gry jest dotarcie do mety jako pierwszy!",
  steps: [
    {
      icon: Users,
      title: "Przygotowanie",
      description: "Gracze otrzymują pionki i tablice, a następnie rozstawiają się na planszy.",
    },
    {
      icon: MessageSquare,
      title: "Dyskusja",
      description:
        "Uczestnicy dyskutują na wylosowany temat, starając się przekonać innych do swoich racji.",
    },
    {
      icon: Vote,
      title: "Głosowanie",
      description: "Każdy gracz tajnie głosuje, przewidując wybory pozostałych uczestników.",
    },
    {
      icon: ArrowRight,
      title: "Wyniki i Ruch",
      description:
        "Po zliczeniu głosów gracze otrzymują punkty i przesuwają pionki w kierunku mety.",
    },
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
};
