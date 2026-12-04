import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/page-layout";

export default function NotFound() {
  return (
    <PageLayout>
      <section className="container mx-auto px-6 pt-40 pb-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <p className="font-display text-7xl font-bold text-gold-gradient mb-6">404</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Nie znaleziono strony</h1>
        <p className="text-white/70 mb-10 max-w-md">
          Strona, której szukasz, nie istnieje albo została przeniesiona.
        </p>
        <Button asChild variant="gold" className="px-8 py-3 h-auto">
          <Link href="/">Wróć na stronę główną</Link>
        </Button>
      </section>
    </PageLayout>
  );
}
