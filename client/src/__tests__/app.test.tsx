import { render, screen } from "@testing-library/react";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CheckoutSessionDto } from "@shared/api";
import App from "@/App";

// Stripe ładuje zewnętrzny skrypt — w testach podmieniamy go na proste atrapy.
vi.mock("@stripe/stripe-js", () => ({ loadStripe: vi.fn(async () => null) }));
vi.mock("@stripe/react-stripe-js", () => ({
  Elements: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  PaymentElement: () => <div data-testid="payment-element" />,
  useStripe: () => null,
  useElements: () => null,
}));

function mockFetch(status: number, body: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(body), { status })),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderAt(path: string) {
  const { hook } = memoryLocation({ path });
  return render(
    <Router hook={hook}>
      <App />
    </Router>,
  );
}

describe("App routing (smoke)", () => {
  it("renderuje stronę główną z nawigacją, hero i stopką", async () => {
    renderAt("/");

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Odkryj\s*Lavirant/);
    expect(screen.getByRole("heading", { name: "Rozgrywka i Zawartość" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("linkuje CTA „Zamów teraz” do /checkout", async () => {
    renderAt("/");

    const orderLinks = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === "/checkout");
    expect(orderLinks.length).toBeGreaterThan(0);
  });

  it("pokazuje błąd na /checkout, gdy serwer nie może rozpocząć płatności", async () => {
    mockFetch(503, { message: "Payments are not configured" });
    renderAt("/checkout");

    expect(await screen.findByText("Checkout Unavailable")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Return to Home" })).toBeInTheDocument();
  });

  it("wyświetla na /checkout kwoty wyliczone przez serwer", async () => {
    const session: CheckoutSessionDto = {
      orderId: 1,
      clientSecret: "pi_1_secret",
      publishableKey: "pk_test",
      summary: {
        product: {
          slug: "lavirant",
          name: "Lavirant",
          image: "x.jpg",
          price: 10000,
          currency: "pln",
        },
        quantity: 1,
        subtotal: 10000,
        shipping: 1500,
        total: 11500,
        currency: "pln",
      },
    };
    mockFetch(201, session);
    renderAt("/checkout");

    expect(await screen.findByTestId("payment-element")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Pay 115,00\s*zł/ })).toBeInTheDocument();
    expect(screen.getByText(/^15,00\s*zł$/)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(
      "/api/checkout",
      expect.objectContaining({ body: JSON.stringify({ productSlug: "lavirant", quantity: 1 }) }),
    );
  });

  it("renderuje 404 dla nieznanej ścieżki", async () => {
    renderAt("/nie-istnieje");

    expect(screen.getByRole("heading", { name: "404 Page Not Found" })).toBeInTheDocument();
  });
});
