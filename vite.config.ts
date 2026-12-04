import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * Tagi wymagające pełnego adresu strony (og:image, og:url). Domena pochodzi
 * z SITE_URL w czasie builda; bez niej tagi są pomijane (podgląd linku bez obrazka).
 */
function siteUrlMeta(): Plugin {
  const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");
  return {
    name: "site-url-meta",
    apply: "build",
    configResolved(config) {
      if (!siteUrl) config.logger.warn("SITE_URL not set: skipping og:image and og:url");
    },
    transformIndexHtml() {
      if (!siteUrl) return [];
      const meta = (attrs: Record<string, string>) => ({
        tag: "meta",
        attrs,
        injectTo: "head" as const,
      });
      return [
        meta({ property: "og:url", content: `${siteUrl}/` }),
        meta({ property: "og:image", content: `${siteUrl}/images/og-1200x630.jpg` }),
        meta({ property: "og:image:width", content: "1200" }),
        meta({ property: "og:image:height", content: "630" }),
        meta({ property: "og:image:alt", content: "Gra planszowa Lavirant" }),
      ];
    },
  };
}

export default defineConfig({
  root: path.resolve(import.meta.dirname, "client"),

  plugins: [react(), siteUrlMeta()],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },

  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },

  base: "/",
});
