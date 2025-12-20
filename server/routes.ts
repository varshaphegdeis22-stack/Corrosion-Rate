import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed data
  const existing = await storage.getCalculations();
  if (existing.length === 0) {
    await storage.createCalculation({
      material: "Carbon Steel",
      environment: "Industrial",
      coating: "None",
      temperature: 25
    });
    await storage.createCalculation({
      material: "Stainless Steel (316)",
      environment: "Marine",
      coating: "None",
      temperature: 20
    });
  }
  
  app.get(api.corrosion.list.path, async (req, res) => {
    const calculations = await storage.getCalculations();
    res.json(calculations);
  });

  app.post(api.corrosion.create.path, async (req, res) => {
    try {
      const input = api.corrosion.create.input.parse(req.body);
      const calculation = await storage.createCalculation(input);
      res.status(201).json(calculation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  return httpServer;
}
