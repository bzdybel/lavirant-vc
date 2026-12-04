import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { CheckoutRequest, CheckoutSessionDto, CheckoutStatusDto } from "@shared/api";
import { apiRequest } from "@/lib/queryClient";

export const PRODUCT_SLUG = "lavirant";

const STATUS_POLL_MS = 2000;
/** Ile razy pytamy o status, zanim pokażemy „płatność jest przetwarzana”. */
const STATUS_MAX_POLLS = 15;

async function startCheckout(request: CheckoutRequest) {
  const res = await apiRequest("POST", "/api/checkout", request);
  return (await res.json()) as CheckoutSessionDto;
}

async function fetchCheckoutStatus(paymentIntentId: string) {
  const res = await apiRequest(
    "GET",
    `/api/checkout/status/${encodeURIComponent(paymentIntentId)}`,
  );
  return (await res.json()) as CheckoutStatusDto;
}

/**
 * Rozpoczyna płatność: serwer wylicza kwotę i tworzy zamówienie `pending`.
 * To query, a nie mutacja, bo React Query deduplikuje równoległe wywołania (jedno
 * zamówienie na wejście na stronę); `gcTime: 0` sprawia, że kolejne wejście zaczyna od nowa.
 */
export function useCheckoutSession(request: CheckoutRequest) {
  return useQuery({
    queryKey: ["checkout-session", request.productSlug, request.quantity],
    queryFn: () => startCheckout(request),
    gcTime: 0,
  });
}

/**
 * Status zamówienia po płatności; odpytuje serwer, dopóki webhook go nie zmieni.
 * `pollingExhausted`: status wciąż `pending` po ostatniej próbie.
 */
export function useCheckoutStatus(paymentIntentId: string | null) {
  const queryClient = useQueryClient();
  const queryKey = ["checkout-status", paymentIntentId];
  const canPollAgain = (state: { dataUpdateCount: number }) =>
    state.dataUpdateCount < STATUS_MAX_POLLS;

  const query = useQuery({
    queryKey,
    queryFn: () => fetchCheckoutStatus(paymentIntentId!),
    enabled: Boolean(paymentIntentId),
    refetchInterval: ({ state }) =>
      state.data?.status === "pending" && canPollAgain(state) ? STATUS_POLL_MS : false,
  });

  const state = queryClient.getQueryState(queryKey);
  const pollingExhausted = query.data?.status === "pending" && !!state && !canPollAgain(state);
  return { ...query, pollingExhausted };
}
