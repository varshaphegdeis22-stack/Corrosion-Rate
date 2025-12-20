import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Environment constraint types with engineering accuracy
export const environmentTypes = [
  "Atmospheric",
  "Marine",
  "Acidic",
  "Alkaline",
  "Soil",
  "Industrial Chemical",
  "Organic / Oil",
  "Oxidizing",
  "Sulfur-rich"
] as const;

export const materialTypes = [
  "Carbon Steel",
  "Stainless Steel (304)",
  "Stainless Steel (316)",
  "Aluminum",
  "Copper",
  "Bronze",
  "Cast Iron"
] as const;

export const coatingTypes = [
  "None",
  "Paint",
  "Galvanized",
  "Epoxy",
  "Powder Coat",
  "Hot-Dip Galvanized",
  "Zinc Plating"
] as const;

export const corrosionCalculations = pgTable("corrosion_calculations", {
  id: serial("id").primaryKey(),
  material: text("material").notNull(), 
  environment: text("environment").notNull(),
  coating: text("coating").notNull(),
  temperature: integer("temperature").notNull(),
  corrosionRate: text("corrosion_rate"),
  estimatedLife: text("estimated_life"),
  accuracy: text("accuracy_percentage"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCorrosionSchema = createInsertSchema(corrosionCalculations)
  .omit({ 
    id: true, 
    createdAt: true,
    corrosionRate: true,
    estimatedLife: true,
    accuracy: true
  })
  .extend({
    material: z.enum(materialTypes),
    environment: z.enum(environmentTypes),
    coating: z.enum(coatingTypes),
    temperature: z.number().min(-30).max(150)
  });

export type CorrosionCalculation = typeof corrosionCalculations.$inferSelect;
export type InsertCorrosion = z.infer<typeof insertCorrosionSchema>;
