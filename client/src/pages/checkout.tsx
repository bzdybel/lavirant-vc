import { useMemo } from "react";
import { Link } from "wouter";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { PRODUCT_SLUG, useCheckoutSession } from "@/features/checkout/api";
import { CheckoutForm } from "@/features/checkout/checkout-form";
import { CheckoutShell, Spinner } from "@/features/checkout/checkout-shell";
import { OrderSummary } from "@/features/checkout/order-summary";

const backLink = (
  <Button asChild variant="ghost" className="mb-6 text-white hover:text-navy">
    <Link href="/">
      <ChevronLeft className="mr-2 h-4 w-4" />
      Wróć do strony głównej
    </Link>
  </Button>
);

export default function Checkout() {
  // Klient wysyła tylko produkt i ilość — kwotę wylicza serwer.
  const session = useCheckoutSession({ productSlug: PRODUCT_SLUG, quantity: 1 });
  const publishableKey = session.data?.publishableKey;
  const stripePromise = useMemo(
    () => (publishableKey ? loadStripe(publishableKey, { locale: "pl" }) : null),
    [publishableKey],
  );

  if (session.isError && !session.isFetching) {
    return (
      <CheckoutShell
        title="Płatność jest chwilowo niedostępna"
        description={`Nie udało się rozpocząć płatności. Spróbuj ponownie za chwilę albo napisz do nas: ${contact.email}.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => session.refetch()}>Spróbuj ponownie</Button>
          <Button asChild variant="outline">
            <Link href="/">Wróć na stronę główną</Link>
          </Button>
        </div>
      </CheckoutShell>
    );
  }

  const { data } = session;

  return (
    <CheckoutShell title="Zamówienie" description="Sprawdź zamówienie i zapłać" before={backLink}>
      {data ? (
        <div className="space-y-8">
          <OrderSummary summary={data.summary} />
          <Elements stripe={stripePromise} options={{ clientSecret: data.clientSecret }}>
            <CheckoutForm totalLabel={formatPrice(data.summary.total, data.summary.currency)} />
          </Elements>
        </div>
      ) : (
        <Spinner label="Przygotowujemy płatność…" />
      )}
    </CheckoutShell>
  );
}
