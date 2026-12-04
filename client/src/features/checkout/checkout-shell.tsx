import type { ReactNode } from "react";
import { PageLayout } from "@/components/layout/page-layout";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

interface CheckoutShellProps {
  title: string;
  description?: string;
  /** Nad kartą, np. link „Wróć”. */
  before?: ReactNode;
  children: ReactNode;
}

/** Wspólny układ stron checkoutu: layout strony i karta z nagłówkiem. */
export function CheckoutShell({ title, description, before, children }: CheckoutShellProps) {
  return (
    <PageLayout>
      <div className="container max-w-3xl mx-auto px-4 pt-32 pb-12">
        {before}
        <Card>
          <CardHeader>
            <h1 className="text-2xl font-semibold leading-none tracking-tight">{title}</h1>
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <div role="status" className="flex items-center justify-center py-10">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      <span className="ml-3">{label}</span>
    </div>
  );
}
