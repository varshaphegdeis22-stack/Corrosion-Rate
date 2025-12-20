import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const corrosionCalculations = pgTable("corrosion_calculations", {
  id: serial("id").primaryKey(),
  material: text("material").notNull(), 
  environment: text("environment").notNull(),
  coating: text("coating").notNull(),
  temperature: integer("temperature").notNull(),
  corrosionRate: text("corrosion_rate"),
  estimatedLife: text("estimated_life"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCorrosionSchema = createInsertSchema(corrosionCalculations).omit({ 
  id: true, 
  createdAt: true,
  corrosionRate: true,
  estimatedLife: true
});

export type CorrosionCalculation = typeof corrosionCalculations.$inferSelect;
export type InsertCorrosion = z.infer<typeof insertCorrosionSchema>;
