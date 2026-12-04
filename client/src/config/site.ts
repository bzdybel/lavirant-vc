import type { LucideIcon } from "lucide-react";
import { Award, Clock, Facebook, Instagram, Twitter, Users, Youtube } from "lucide-react";

/**
 * Dane strony wspólne dla wielu komponentów: nawigacja, kontakt, linki, fakty o grze.
 * Zmiana treści nie wymaga zmian w JSX.
 */

/** Identyfikatory sekcji strony głównej — jedno źródło dla `id` sekcji i linków w menu. */
export const sectionIds = {
  about: "o-grze",
  contents: "zawartosc",
  howToPlay: "jak-grac",
} as const;

export const checkoutPath = "/checkout";
export const orderCtaLabel = "Zamów teraz";

/** Link do sekcji strony głównej; działa także z innych podstron. */
export const sectionHref = (id: string) => `/#${id}`;

export const mainNav = [
  { label: "O grze", href: sectionHref(sectionIds.about) },
  { label: "Zawartość", href: sectionHref(sectionIds.contents) },
  { label: "Jak grać", href: sectionHref(sectionIds.howToPlay) },
];

export const contact = {
  addressLines: ["ul. Planszowa 123", "00-001 Warszawa", "Polska"],
  phone: "+48 123 456 789",
  email: "kontakt@lavirant.pl",
};

// TODO: uzupełnić prawdziwe adresy (na razie prowadzą donikąd).
export const socialLinks: { label: string; icon: LucideIcon; href: string }[] = [
  { label: "Facebook", icon: Facebook, href: "#" },
  { label: "Twitter", icon: Twitter, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "YouTube", icon: Youtube, href: "#" },
];

// TODO: sklep w Polsce wymaga regulaminu i polityki prywatności przed startem sprzedaży.
export const legalLinks = [
  { label: "Regulamin", href: "#" },
  { label: "Polityka Prywatności", href: "#" },
  { label: "Polityka Cookies", href: "#" },
];

export const companyName = "Lavirant Games";

export const tagline =
  "Wciągająca gra towarzyska oparta na dyskusji, przekonywaniu i strategicznym głosowaniu, która spodoba się wszystkim miłośnikom planszówek.";

/** Podstawowe fakty o grze — pigułki w hero i karty w sekcji rozgrywki. */
export const gameFacts: { icon: LucideIcon; label: string; description: string }[] = [
  { icon: Users, label: "5-8 graczy", description: "Idealna rozgrywka z przyjaciółmi i rodziną" },
  { icon: Clock, label: "Około 45 minut", description: "Szybka i dynamiczna rozgrywka" },
  { icon: Award, label: "Od 13 lat", description: "Dla nastolatków i dorosłych" },
];
