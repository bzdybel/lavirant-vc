import { useEffect, useState } from "react";

/** `true`, gdy strona jest przewinięta o więcej niż `threshold` pikseli. */
export function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return scrolled;
}
