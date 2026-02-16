import { db } from "./db";
import {
  loveNotes,
  coupons,
  memories,
  type InsertLoveNote,
  type InsertCoupon,
  type InsertMemory,
  type LoveNote,
  type Coupon,
  type Memory
} from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  // Love Notes
  getLoveNotes(): Promise<LoveNote[]>;
  createLoveNote(note: InsertLoveNote): Promise<LoveNote>;

  // Coupons
  getCoupons(): Promise<Coupon[]>;
  redeemCoupon(id: number): Promise<Coupon | undefined>;
  resetCoupon(id: number): Promise<Coupon | undefined>;
  createCoupon(coupon: InsertCoupon): Promise<Coupon>;

  // Memories
  getMemories(): Promise<Memory[]>;
  createMemory(memory: InsertMemory): Promise<Memory>;
  updateMemory(id: number, memory: Partial<InsertMemory>): Promise<Memory | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Love Notes
  async getLoveNotes(): Promise<LoveNote[]> {
    return await db.select().from(loveNotes);
  }

  async createLoveNote(note: InsertLoveNote): Promise<LoveNote> {
    const [newNote] = await db.insert(loveNotes).values(note).returning();
    return newNote;
  }

  // Coupons
  async getCoupons(): Promise<Coupon[]> {
    return await db.select().from(coupons).orderBy(asc(coupons.id));
  }

  async redeemCoupon(id: number): Promise<Coupon | undefined> {
    const [updated] = await db
      .update(coupons)
      .set({ isRedeemed: true, redeemedAt: new Date() })
      .where(eq(coupons.id, id))
      .returning();
    return updated;
  }

  async resetCoupon(id: number): Promise<Coupon | undefined> {
    const [updated] = await db
      .update(coupons)
      .set({ isRedeemed: false, redeemedAt: null })
      .where(eq(coupons.id, id))
      .returning();
    return updated;
  }

  async createCoupon(coupon: InsertCoupon): Promise<Coupon> {
    const [newCoupon] = await db.insert(coupons).values(coupon).returning();
    return newCoupon;
  }

  // Memories
  async getMemories(): Promise<Memory[]> {
    return await db.select().from(memories).orderBy(asc(memories.order));
  }

  async createMemory(memory: InsertMemory): Promise<Memory> {
    const [newMemory] = await db.insert(memories).values(memory).returning();
    return newMemory;
  }

  async updateMemory(id: number, memory: Partial<InsertMemory>): Promise<Memory | undefined> {
    const [updated] = await db
      .update(memories)
      .set(memory)
      .where(eq(memories.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
