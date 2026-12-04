import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useMemo, useState } from 'react';
import type { CheckoutSessionDto, OrderSummaryDto } from "@shared/api";
import { apiRequest } from "@/lib/queryClient";
import { formatPrice } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, ShieldCheck, TruckIcon } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const PRODUCT_SLUG = "lavirant";

const CheckoutForm = ({ summary }: { summary: OrderSummaryDto }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [, navigate] = useLocation();
  const price = (amount: number) => formatPrice(amount, summary.currency);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin,
      },
      redirect: 'if_required',
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      // Status zamówienia ustawia serwer na podstawie webhooka Stripe.
      toast({
        title: "Payment Successful",
        description: "Thank you for your purchase!",
      });
      setTimeout(() => navigate('/'), 2000);
    } else {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{price(summary.subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span>{price(summary.shipping)}</span>
        </div>
        <Separator />
        <div className="flex justify-between font-medium">
          <span>Total</span>
          <span>{price(summary.total)}</span>
        </div>
      </div>
      
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing} 
        className="w-full bg-primary-900 hover:bg-primary-700"
      >
        {isProcessing ? "Processing..." : `Pay ${price(summary.total)}`}
      </Button>
      
      <div className="flex flex-col space-y-2 mt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4" />
          <span>Secure payment processing</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <TruckIcon className="h-4 w-4" />
          <span>Shipping: {price(summary.shipping)}</span>
        </div>
      </div>
    </form>
  );
};

export default function Checkout() {
  const [session, setSession] = useState<CheckoutSessionDto | null>(null);
  const [failed, setFailed] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    // Kwotę wylicza serwer — klient wysyła tylko produkt i ilość.
    apiRequest("POST", "/api/checkout", { productSlug: PRODUCT_SLUG, quantity: 1 })
      .then((res) => res.json() as Promise<CheckoutSessionDto>)
      .then(setSession)
      .catch((err) => {
        console.error("Error starting checkout:", err);
        setFailed(true);
      });
  }, []);

  const publishableKey = session?.publishableKey;
  const stripePromise = useMemo(
    () => (publishableKey ? loadStripe(publishableKey) : null),
    [publishableKey],
  );

  if (failed) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container max-w-3xl mx-auto px-4 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Checkout Unavailable</CardTitle>
              <CardDescription>
                We couldn't start the checkout. Please try again later or contact support.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button onClick={() => navigate('/')}>Return to Home</Button>
            </CardFooter>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container max-w-3xl mx-auto px-4 py-12">
        <Button 
          variant="ghost" 
          className="mb-6" 
          onClick={() => navigate('/')}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to shopping
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Checkout</CardTitle>
            <CardDescription>Complete your purchase</CardDescription>
          </CardHeader>
          <CardContent>
            {session && (
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                <div className="flex gap-4 items-center">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img
                      src={session.summary.product.image}
                      alt={session.summary.product.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">{session.summary.product.name}</h3>
                    <p className="text-muted-foreground">
                      {formatPrice(session.summary.product.price, session.summary.currency)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {session ? (
              <Elements stripe={stripePromise} options={{ clientSecret: session.clientSecret }}>
                <CheckoutForm summary={session.summary} />
              </Elements>
            ) : (
              <div className="flex items-center justify-center py-10">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <span className="ml-3">Preparing checkout...</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
