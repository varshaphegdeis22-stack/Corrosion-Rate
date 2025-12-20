import { db } from "./db";
import {
  corrosionCalculations,
  type InsertCorrosion,
  type CorrosionCalculation
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createCalculation(calculation: InsertCorrosion): Promise<CorrosionCalculation>;
  getCalculations(): Promise<CorrosionCalculation[]>;
}

export class DatabaseStorage implements IStorage {
  async createCalculation(insertCorrosion: InsertCorrosion): Promise<CorrosionCalculation> {
    // Simple mock calculation logic could go here if needed, 
    // but for now we'll just store the inputs and mock the results in the frontend or here.
    // Let's add some mock results here to make it feel real.
    
    let rate = "0.1 mm/year";
    let life = "20 years";

    if (insertCorrosion.environment === "Marine" || insertCorrosion.environment === "Chemical Plant") {
       rate = "0.5 mm/year";
       life = "5 years";
    }
    if (insertCorrosion.material.includes("Stainless")) {
       rate = "0.01 mm/year";
       life = "50+ years";
    }

    const [calculation] = await db.insert(corrosionCalculations).values({
      ...insertCorrosion,
      corrosionRate: rate,
      estimatedLife: life
    }).returning();
    return calculation;
  }

  async getCalculations(): Promise<CorrosionCalculation[]> {
    return await db.select()
      .from(corrosionCalculations)
      .orderBy(desc(corrosionCalculations.createdAt));
  }
}

export const storage = new DatabaseStorage();
