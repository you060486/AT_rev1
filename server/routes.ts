import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  heroContentSchema,
  portfolioContentSchema,
  aboutContentSchema,
  contactContentSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/content/hero", async (req, res) => {
    try {
      const content = await storage.getHeroContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch hero content" });
    }
  });

  app.put("/api/content/hero", async (req, res) => {
    try {
      const validated = heroContentSchema.parse(req.body);
      const content = await storage.updateHeroContent(validated);
      res.json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid hero content data" });
    }
  });

  app.get("/api/content/portfolio", async (req, res) => {
    try {
      const content = await storage.getPortfolioContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio content" });
    }
  });

  app.put("/api/content/portfolio", async (req, res) => {
    try {
      const validated = portfolioContentSchema.parse(req.body);
      const content = await storage.updatePortfolioContent(validated);
      res.json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid portfolio content data" });
    }
  });

  app.get("/api/content/about", async (req, res) => {
    try {
      const content = await storage.getAboutContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch about content" });
    }
  });

  app.put("/api/content/about", async (req, res) => {
    try {
      const validated = aboutContentSchema.parse(req.body);
      const content = await storage.updateAboutContent(validated);
      res.json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid about content data" });
    }
  });

  app.get("/api/content/contact", async (req, res) => {
    try {
      const content = await storage.getContactContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact content" });
    }
  });

  app.put("/api/content/contact", async (req, res) => {
    try {
      const validated = contactContentSchema.parse(req.body);
      const content = await storage.updateContactContent(validated);
      res.json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid contact content data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
