import { describe, expect, it } from "vitest";
import { loadEnv } from "./env";

const base = { DATABASE_URL: "postgres://u:p@localhost:5432/db" };

describe("loadEnv", () => {
  it("ustawia wartości domyślne w dev", () => {
    expect(loadEnv(base)).toMatchObject({ NODE_ENV: "development", PORT: 5000, TRUST_PROXY: 1 });
  });

  it("wymaga DATABASE_URL", () => {
    expect(() => loadEnv({})).toThrow(/DATABASE_URL/);
  });

  it("wymaga kluczy Stripe w produkcji", () => {
    expect(() => loadEnv({ ...base, NODE_ENV: "production" })).toThrow(
      /STRIPE_SECRET_KEY[\s\S]*STRIPE_PUBLISHABLE_KEY[\s\S]*STRIPE_WEBHOOK_SECRET/,
    );
  });
});
