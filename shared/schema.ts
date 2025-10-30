import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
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

export const heroContentSchema = z.object({
  id: z.string().default("hero"),
  badge: z.string(),
  mainText: z.string(),
  highlightText: z.string(),
  subText: z.string(),
  tagline: z.string(),
  ctaWorkButton: z.string(),
  ctaContactButton: z.string(),
});

export const introContentSchema = z.object({
  id: z.string().default("intro"),
  name: z.string(),
  subtitle: z.string(),
  buttonText: z.string(),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
  tags: z.array(z.string()),
  link: z.string().optional(),
});

export const portfolioContentSchema = z.object({
  id: z.string().default("portfolio"),
  sectionBadge: z.string(),
  sectionTitle: z.string(),
  projects: z.array(projectSchema),
});

export const skillSchema = z.object({
  id: z.string(),
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const aboutContentSchema = z.object({
  id: z.string().default("about"),
  sectionBadge: z.string(),
  sectionTitle: z.string(),
  mainParagraph: z.string(),
  secondParagraph: z.string(),
  rotatingPhrases: z.array(z.string()),
  skills: z.array(skillSchema),
});

export const contactItemSchema = z.object({
  id: z.string(),
  icon: z.enum(['Mail', 'Send', 'Github', 'Linkedin']),
  label: z.string(),
  value: z.string(),
  href: z.string(),
});

export const contactContentSchema = z.object({
  id: z.string().default("contact"),
  sectionBadge: z.string(),
  sectionTitle: z.string(),
  sectionSubtitle: z.string(),
  contacts: z.array(contactItemSchema),
  ctaButtonText: z.string(),
  ctaButtonEmail: z.string(),
});

export type HeroContent = z.infer<typeof heroContentSchema>;
export type IntroContent = z.infer<typeof introContentSchema>;
export type Project = z.infer<typeof projectSchema>;
export type PortfolioContent = z.infer<typeof portfolioContentSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type AboutContent = z.infer<typeof aboutContentSchema>;
export type ContactItem = z.infer<typeof contactItemSchema>;
export type ContactContent = z.infer<typeof contactContentSchema>;
