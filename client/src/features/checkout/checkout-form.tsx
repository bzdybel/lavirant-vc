import { useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export const SUCCESS_PATH = "/checkout/success";

/** Formularz Stripe Payment Element. Status zamówienia ustawia webhook, nie ten formularz. */
export function CheckoutForm({ totalLabel }: { totalLabel: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    // Metody z przekierowaniem (np. BLIK, Przelewy24) wracają na return_url z
    // ?payment_intent=…; karty kończą się tutaj bez przeładowania strony.
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.origin + SUCCESS_PATH },
      redirect: "if_required",
    });

    if (error) {
      toast({
        title: "Płatność nie powiodła się",
        description: error.message,
        variant: "destructive",
      });
      setIsProcessing(false);
    } else if (paymentIntent) {
      navigate(`${SUCCESS_PATH}?payment_intent=${encodeURIComponent(paymentIntent.id)}`);
    } else {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button type="submit" disabled={!stripe || isProcessing} className="w-full">
        {isProcessing ? "Przetwarzanie…" : `Zapłać ${totalLabel}`}
      </Button>
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="h-4 w-4" />
        Bezpieczna płatność obsługiwana przez Stripe
      </p>
    </form>
  );
}
