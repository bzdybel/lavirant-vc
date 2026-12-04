import { and, eq, ne } from "drizzle-orm";
import type { Database } from "../../db/client";
import { orders, type NewOrder, type Order, type OrderStatus } from "../../db/schema";

export interface OrderRepository {
  create(order: NewOrder): Promise<Order>;
  findById(id: number): Promise<Order | undefined>;
  findByPaymentIntent(paymentIntentId: string): Promise<Order | undefined>;
  /** Ustawia status zamówienia powiązanego z płatnością. Zamówienia opłaconego nie zmienia. */
  updateStatusByPaymentIntent(
    paymentIntentId: string,
    status: OrderStatus,
  ): Promise<Order | undefined>;
}

export class DrizzleOrderRepository implements OrderRepository {
  constructor(private readonly db: Database) {}

  async create(order: NewOrder) {
    const [created] = await this.db.insert(orders).values(order).returning();
    return created;
  }

  async findById(id: number) {
    const [order] = await this.db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async findByPaymentIntent(paymentIntentId: string) {
    const [order] = await this.db
      .select()
      .from(orders)
      .where(eq(orders.paymentIntentId, paymentIntentId));
    return order;
  }

  async updateStatusByPaymentIntent(paymentIntentId: string, status: OrderStatus) {
    const [updated] = await this.db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(and(eq(orders.paymentIntentId, paymentIntentId), ne(orders.status, "paid")))
      .returning();
    return updated;
  }
}
