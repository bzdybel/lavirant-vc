import { Link, useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { checkoutPath, contact } from "@/config/site";
import { useCheckoutStatus } from "@/features/checkout/api";
import { CheckoutShell, Spinner } from "@/features/checkout/checkout-shell";

function Actions({ retry }: { retry?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {retry && (
        <Button asChild>
          <Link href={checkoutPath}>Spróbuj ponownie</Link>
        </Button>
      )}
      <Button asChild variant={retry ? "outline" : "default"}>
        <Link href="/">Wróć na stronę główną</Link>
      </Button>
    </div>
  );
}

/**
 * Potwierdzenie po płatności. Stripe wraca tu z `?payment_intent=…&redirect_status=…`;
 * o tym, czy zamówienie jest opłacone, decyduje status z serwera (ustawiany przez webhook).
 */
export default function CheckoutSuccess() {
  const params = new URLSearchParams(useSearch());
  const paymentIntentId = params.get("payment_intent");
  const status = useCheckoutStatus(paymentIntentId);
  const order = status.data;

  if (!paymentIntentId) {
    return (
      <CheckoutShell
        title="Brak informacji o płatności"
        description="Nie wiemy, której płatności dotyczy ta strona."
      >
        <Actions />
      </CheckoutShell>
    );
  }

  if (params.get("redirect_status") === "failed" || order?.status === "failed") {
    return (
      <CheckoutShell
        title="Płatność nie powiodła się"
        description="Pieniądze nie zostały pobrane. Możesz spróbować ponownie, także inną metodą płatności."
      >
        <Actions retry />
      </CheckoutShell>
    );
  }

  if (status.isError) {
    return (
      <CheckoutShell
        title="Nie udało się sprawdzić płatności"
        description={`Jeśli pieniądze zostały pobrane, zamówienie zrealizujemy. W razie pytań napisz do nas: ${contact.email}.`}
      >
        <Actions />
      </CheckoutShell>
    );
  }

  if (order?.status === "paid") {
    return (
      <CheckoutShell
        title="Dziękujemy za zamówienie!"
        description={`Płatność za zamówienie nr ${order.orderId} została przyjęta.`}
      >
        <Actions />
      </CheckoutShell>
    );
  }

  if (!order || !status.pollingExhausted) {
    return (
      <CheckoutShell title="Potwierdzamy płatność">
        <Spinner label="To potrwa tylko chwilę…" />
      </CheckoutShell>
    );
  }

  return (
    <CheckoutShell
      title="Płatność jest przetwarzana"
      description={`Zamówienie nr ${order.orderId} czeka na potwierdzenie płatności. Zrealizujemy je, gdy tylko je otrzymamy. W razie pytań napisz do nas: ${contact.email}.`}
    >
      <Actions />
    </CheckoutShell>
  );
}
