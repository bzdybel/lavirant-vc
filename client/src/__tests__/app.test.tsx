import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CheckoutSessionDto } from "@shared/api";
import App from "@/App";
import { queryClient } from "@/lib/queryClient";
import { mainNav } from "@/config/site";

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
  queryClient.clear();
});

function renderAt(path: string) {
  const { hook, searchHook } = memoryLocation({ path });
  return render(
    <Router hook={hook} searchHook={searchHook}>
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

  it("ma link „Przejdź do treści” prowadzący do <main>", () => {
    renderAt("/");

    const skip = screen.getByRole("link", { name: "Przejdź do treści" });
    const main = screen.getByRole("main");
    expect(skip).toHaveAttribute("href", `#${main.id}`);
  });

  it("linkuje CTA „Zamów teraz” do /checkout", async () => {
    renderAt("/");

    const orderLinks = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === "/checkout");
    expect(orderLinks.length).toBeGreaterThan(0);
    // Link nie może zawierać przycisku (niepoprawny HTML, dwa elementy w kolejności Tab).
    for (const link of orderLinks) expect(link.querySelector("button")).toBeNull();
  });

  it("każdy link menu prowadzi do istniejącej sekcji strony głównej", async () => {
    const { container } = renderAt("/");

    const anchors = new Set(
      screen
        .getAllByRole("link")
        .map((a) => a.getAttribute("href") ?? "")
        .filter((href) => href.startsWith("/#")),
    );
    expect(anchors.size).toBe(mainNav.length);
    for (const href of Array.from(anchors)) {
      expect(container.querySelector(`[id="${href.slice(2)}"]`), href).not.toBeNull();
    }
  });

  it("pokazuje błąd na /checkout, gdy serwer nie może rozpocząć płatności", async () => {
    mockFetch(503, { message: "Payments are not configured" });
    renderAt("/checkout");

    expect(await screen.findByText("Płatność jest chwilowo niedostępna")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Wróć na stronę główną" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("po błędzie „Spróbuj ponownie” rozpoczyna płatność jeszcze raz", async () => {
    mockFetch(503, { message: "Payments are not configured" });
    renderAt("/checkout");

    fireEvent.click(await screen.findByRole("button", { name: "Spróbuj ponownie" }));
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(await screen.findByRole("button", { name: "Spróbuj ponownie" })).toBeInTheDocument();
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
    expect(screen.getByRole("button", { name: /Zapłać 115,00\s*zł/ })).toBeInTheDocument();
    expect(screen.getByText(/^15,00\s*zł$/)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(
      "/api/checkout",
      expect.objectContaining({ body: JSON.stringify({ productSlug: "lavirant", quantity: 1 }) }),
    );
  });

  it("zaczyna płatność tylko raz na wejście na /checkout", async () => {
    mockFetch(503, { message: "x" });
    renderAt("/checkout");
    await screen.findByText("Płatność jest chwilowo niedostępna");
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("renderuje 404 dla nieznanej ścieżki", async () => {
    renderAt("/nie-istnieje");

    expect(screen.getByRole("heading", { name: "Nie znaleziono strony" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Wróć na stronę główną" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});

describe("/checkout/success", () => {
  it("potwierdza opłacone zamówienie na podstawie statusu z serwera", async () => {
    mockFetch(200, { orderId: 42, status: "paid" });
    renderAt("/checkout/success?payment_intent=pi_1&redirect_status=succeeded");

    expect(await screen.findByText("Dziękujemy za zamówienie!")).toBeInTheDocument();
    expect(screen.getByText(/zamówienie nr 42/)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith("/api/checkout/status/pi_1", expect.anything());
  });

  it("czeka na webhook, gdy zamówienie jest jeszcze pending", async () => {
    mockFetch(200, { orderId: 42, status: "pending" });
    renderAt("/checkout/success?payment_intent=pi_1");

    expect(await screen.findByText("Potwierdzamy płatność")).toBeInTheDocument();
    expect(screen.queryByText("Dziękujemy za zamówienie!")).toBeNull();
  });

  it("pokazuje błąd i link do ponowienia, gdy płatność się nie udała", async () => {
    mockFetch(200, { orderId: 42, status: "pending" });
    renderAt("/checkout/success?payment_intent=pi_1&redirect_status=failed");

    expect(await screen.findByText("Płatność nie powiodła się")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Spróbuj ponownie" })).toHaveAttribute(
      "href",
      "/checkout",
    );
  });

  it("nie odpytuje serwera bez identyfikatora płatności", () => {
    mockFetch(200, {});
    renderAt("/checkout/success");

    expect(screen.getByText("Brak informacji o płatności")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });
});
