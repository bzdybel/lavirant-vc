import { render, screen } from "@testing-library/react";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { describe, expect, it, vi } from "vitest";

// Checkout inicjalizuje Stripe przy imporcie modułu — w testach bez klucza
// strona powinna pokazać komunikat o braku konfiguracji.
vi.stubEnv("VITE_STRIPE_PUBLIC_KEY", "");

async function renderAt(path: string) {
  const { default: App } = await import("@/App");
  const { hook } = memoryLocation({ path });
  return render(
    <Router hook={hook}>
      <App />
    </Router>,
  );
}

describe("App routing (smoke)", () => {
  it("renderuje stronę główną z nawigacją, hero i stopką", async () => {
    await renderAt("/");

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Odkryj\s*Lavirant/);
    expect(screen.getByRole("heading", { name: "Rozgrywka i Zawartość" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("linkuje CTA „Zamów teraz” do /checkout", async () => {
    await renderAt("/");

    const orderLinks = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === "/checkout");
    expect(orderLinks.length).toBeGreaterThan(0);
  });

  it("pokazuje błąd konfiguracji płatności na /checkout bez klucza Stripe", async () => {
    await renderAt("/checkout");

    expect(screen.getByText("Payment Configuration Error")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Return to Home" })).toBeInTheDocument();
  });

  it("renderuje 404 dla nieznanej ścieżki", async () => {
    await renderAt("/nie-istnieje");

    expect(screen.getByRole("heading", { name: "404 Page Not Found" })).toBeInTheDocument();
  });
});
