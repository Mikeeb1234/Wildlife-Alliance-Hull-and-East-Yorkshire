import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        return res.status(400).json({ 
          message: "Invalid form data", 
          errors: validatedData.error.errors 
        });
      }

      const message = await storage.createContactMessage(validatedData.data);
      
      res.status(201).json({
        message: "Contact message received successfully",
        data: message
      });
    } catch (error) {
      console.error("Error saving contact message:", error);
      res.status(500).json({ message: "Failed to save contact message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
