import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  introContentSchema,
  heroContentSchema,
  portfolioContentSchema,
  aboutContentSchema,
  contactContentSchema,
} from "@shared/schema";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, "../attached_assets/uploads"));
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    }
  }),
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images are allowed'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/content/intro", async (req, res) => {
    try {
      const content = await storage.getIntroContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch intro content" });
    }
  });

  app.put("/api/content/intro", async (req, res) => {
    try {
      const validated = introContentSchema.parse(req.body);
      const content = await storage.updateIntroContent(validated);
      res.json(content);
    } catch (error) {
      res.status(400).json({ error: "Invalid intro content data" });
    }
  });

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

  app.post("/api/upload", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      const imageUrl = `/attached_assets/uploads/${req.file.filename}`;
      res.json({ url: imageUrl });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
