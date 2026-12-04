import { PGlite } from "@electric-sql/pglite";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { createApp, type AppOptions } from "../app";
import type { Product } from "../config/shop";
import { MIGRATIONS_FOLDER, type Database } from "../db/client";
import * as schema from "../db/schema";
import { BadRequestError } from "../http/errors";
import { CheckoutService } from "../modules/orders/checkout.service";
import { DrizzleOrderRepository } from "../modules/orders/order.repository";
import type {
  CreatePaymentInput,
  PaymentEvent,
  PaymentGateway,
} from "../modules/payments/payment.gateway";
import { StaticProductRepository } from "../modules/products/product.repository";

/** Prawdziwy Postgres (PGlite, w pamięci) z migracjami produkcyjnymi. */
export async function createTestDatabase(): Promise<Database> {
  const db = drizzle(new PGlite(), { schema });
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER });
  return db as Database;
}

export async function resetDatabase(db: Database) {
  await db.execute(sql`TRUNCATE orders RESTART IDENTITY`);
}

export const TEST_SIGNATURE = "test-signature";

export class FakePaymentGateway implements PaymentGateway {
  readonly publishableKey = "pk_test_fake";
  readonly created: CreatePaymentInput[] = [];

  async createPaymentIntent(input: CreatePaymentInput) {
    this.created.push(input);
    const id = `pi_fake_${this.created.length}`;
    return { id, clientSecret: `${id}_secret` };
  }

  parseWebhookEvent(rawBody: Buffer, signature: string | undefined): PaymentEvent {
    if (signature !== TEST_SIGNATURE) throw new BadRequestError("Invalid Stripe signature");
    return JSON.parse(rawBody.toString("utf8")) as PaymentEvent;
  }
}

export const TEST_PRODUCT: Product = {
  slug: "lavirant",
  name: "Lavirant",
  image: "https://example.com/lavirant.jpg",
  price: 10000,
};

export const TEST_SHOP = { currency: "pln", shippingFee: 1500 };

export async function createTestApp(db: Database, payments: PaymentGateway, options?: AppOptions) {
  const products = new StaticProductRepository([TEST_PRODUCT]);
  const orders = new DrizzleOrderRepository(db);
  const checkout = new CheckoutService(products, orders, payments, TEST_SHOP);
  const app = await createApp(
    { products, payments, checkout, currency: TEST_SHOP.currency },
    undefined,
    options,
  );
  return { app, orders, payments };
}
