import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const cartItems = pgTable("cart_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  imageUrl: text("image_url").notNull(),
  frameId: text("frame_id").notNull(),
  sizeId: text("size_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
});

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;

export const frameStyles = [
  {
    id: "classic-white",
    name: "Classic White",
    borderColor: "#ffffff",
    borderWidth: 16,
    bgColor: "#ffffff",
    captionColor: "#1a1a1a",
  },
  {
    id: "vintage-cream",
    name: "Vintage Cream",
    borderColor: "#f5f0e8",
    borderWidth: 16,
    bgColor: "#f5f0e8",
    captionColor: "#5c4a3a",
  },
  {
    id: "black-border",
    name: "Black Border",
    borderColor: "#1a1a1a",
    borderWidth: 16,
    bgColor: "#1a1a1a",
    captionColor: "#ffffff",
  },
  {
    id: "wood-frame",
    name: "Wood Frame",
    borderColor: "#8b5a2b",
    borderWidth: 18,
    bgColor: "#a0522d",
    captionColor: "#f5f0e8",
  },
  {
    id: "metallic-silver",
    name: "Metallic Silver",
    borderColor: "#c0c0c0",
    borderWidth: 14,
    bgColor: "#d4d4d4",
    captionColor: "#333333",
  },
  {
    id: "retro-rainbow",
    name: "Retro Rainbow",
    borderColor: "linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)",
    borderWidth: 16,
    bgColor: "#ffffff",
    captionColor: "#333333",
  },
] as const;

export const polaroidSizes = [
  { id: "2x2", label: "2x2", dimensions: '2" x 2"', price: 3.99, aspectRatio: 1 },
  { id: "2.5x2.5", label: "2.5x2.5", dimensions: '2.5" x 2.5"', price: 4.99, aspectRatio: 1 },
  { id: "3x3", label: "3x3", dimensions: '3" x 3"', price: 5.99, aspectRatio: 1 },
  { id: "2x3", label: "2x3", dimensions: '2" x 3"', price: 4.49, aspectRatio: 0.67 },
] as const;

export type FrameStyle = typeof frameStyles[number];
export type PolaroidSize = typeof polaroidSizes[number];
