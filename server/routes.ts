import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBucketListItemSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all bucket list items
  app.get("/api/bucket-list", async (req, res) => {
    try {
      const items = await storage.getAllBucketListItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bucket list items" });
    }
  });

  // Get single bucket list item
  app.get("/api/bucket-list/:id", async (req, res) => {
    try {
      const item = await storage.getBucketListItem(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bucket list item" });
    }
  });

  // Create new bucket list item
  app.post("/api/bucket-list", async (req, res) => {
    try {
      const validatedData = insertBucketListItemSchema.parse(req.body);
      const item = await storage.createBucketListItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create bucket list item" });
    }
  });

  // Complete bucket list item
  app.patch("/api/bucket-list/:id/complete", async (req, res) => {
    try {
      const item = await storage.completeBucketListItem(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "Failed to complete bucket list item" });
    }
  });

  // Delete bucket list item
  app.delete("/api/bucket-list/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBucketListItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete bucket list item" });
    }
  });

  // Get stats
  app.get("/api/stats", async (req, res) => {
    try {
      const items = await storage.getAllBucketListItems();
      const totalItems = items.length;
      const completedItems = items.filter(item => item.completed).length;
      
      res.json({
        totalItems,
        completedItems,
        completionRate: totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
