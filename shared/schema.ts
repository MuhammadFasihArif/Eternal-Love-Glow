import { pgTable, text, serial, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Love Notes / Reasons I Love You
export const loveNotes = pgTable("love_notes", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  category: text("category").default("general"), // 'funny', 'deep', 'memory'
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Digital Coupons
export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  emoji: text("emoji").notNull(),
  isRedeemed: boolean("is_redeemed").default(false),
  redeemedAt: timestamp("redeemed_at"),
});

// Timeline / Memory Lane
export const memories = pgTable("memories", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url"), // Can be null if just text
  date: text("date"), // Flexible date string like "Summer 2023"
  order: integer("order").default(0),
});

// === BASE SCHEMAS ===
export const insertLoveNoteSchema = createInsertSchema(loveNotes).omit({ id: true, createdAt: true, isRead: true });
export const insertCouponSchema = createInsertSchema(coupons).omit({ id: true, isRedeemed: true, redeemedAt: true });
export const insertMemorySchema = createInsertSchema(memories).omit({ id: true });
export const updateMemorySchema = createInsertSchema(memories).omit({ id: true }).partial();

// === EXPLICIT API CONTRACT TYPES ===
export type LoveNote = typeof loveNotes.$inferSelect;
export type InsertLoveNote = z.infer<typeof insertLoveNoteSchema>;

export type Coupon = typeof coupons.$inferSelect;
export type InsertCoupon = z.infer<typeof insertCouponSchema>;

export type Memory = typeof memories.$inferSelect;
export type InsertMemory = z.infer<typeof insertMemorySchema>;
export type UpdateMemory = z.infer<typeof updateMemorySchema>;

// Request types
export type CreateLoveNoteRequest = InsertLoveNote;
export type CreateCouponRequest = InsertCoupon;
export type CreateMemoryRequest = InsertMemory;
export type UpdateMemoryRequest = UpdateMemory;
export type RedeemCouponRequest = { isRedeemed: boolean };

// Response types
export type LoveNoteResponse = LoveNote;
export type CouponResponse = Coupon;
export type MemoryResponse = Memory;
