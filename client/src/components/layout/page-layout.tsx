import type { ReactNode } from "react";
import Navbar from "./navbar";
import Footer from "./footer";

/** Wspólny szkielet podstron: stała nawigacja, treść, stopka. */
export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
