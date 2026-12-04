import { useEffect } from "react";

/**
 * Przewija do elementu z `location.hash` po zamontowaniu strony. Przy wejściu z innej
 * podstrony (np. `/checkout` → `/#zawartosc`) przeglądarka szuka kotwicy, zanim React
 * wyrenderuje sekcje, więc sama nie przewinie.
 */
export function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
}
