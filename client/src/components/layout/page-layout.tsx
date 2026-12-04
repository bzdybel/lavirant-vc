import type { ReactNode } from "react";
import Navbar from "./navbar";
import Footer from "./footer";

const MAIN_ID = "tresc";

/** Wspólny szkielet podstron: stała nawigacja, treść, stopka. */
export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Pierwszy element w kolejności Tab: pozwala z klawiatury ominąć nawigację. */}
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-navy"
      >
        Przejdź do treści
      </a>
      <Navbar />
      <main id={MAIN_ID} tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
