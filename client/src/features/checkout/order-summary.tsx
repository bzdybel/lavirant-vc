import type { OrderSummaryDto } from "@shared/api";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";

function Row({ label, amount, strong }: { label: string; amount: string; strong?: boolean }) {
  return (
    <div className={strong ? "flex justify-between font-medium" : "flex justify-between text-sm"}>
      <span className={strong ? undefined : "text-muted-foreground"}>{label}</span>
      <span>{amount}</span>
    </div>
  );
}

/** Produkt i kwoty wyliczone przez serwer. */
export function OrderSummary({ summary }: { summary: OrderSummaryDto }) {
  const price = (amount: number) => formatPrice(amount, summary.currency);
  const { product, quantity } = summary;

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-center">
        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div>
          <h3 className="font-medium">{product.name}</h3>
          <p className="text-muted-foreground">
            {quantity > 1 && `${quantity} × `}
            {price(product.price)}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Row label="Produkty" amount={price(summary.subtotal)} />
        <Row label="Dostawa" amount={price(summary.shipping)} />
        <Separator />
        <Row label="Razem" amount={price(summary.total)} strong />
      </div>
    </div>
  );
}
