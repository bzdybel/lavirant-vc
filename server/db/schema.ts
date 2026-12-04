import { integer, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const orderStatus = pgEnum("order_status", ["pending", "paid", "failed"]);

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  productSlug: text("product_slug").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: integer("unit_price").notNull(),
  shipping: integer("shipping").notNull(),
  total: integer("total").notNull(),
  currency: text("currency").notNull(),
  status: orderStatus("status").notNull().default("pending"),
  paymentIntentId: text("payment_intent_id").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type OrderStatus = (typeof orderStatus.enumValues)[number];
