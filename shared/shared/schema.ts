
import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const scans = pgTable("scans", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(),
  aiProbability: integer("ai_probability").notNull(), // 0-100
  morphScore: integer("morph_score").notNull().default(0), // 0-100
  verdict: text("verdict").notNull(), // "Likely AI-Generated" | "Likely Authentic"
  morphDetails: json("morph_details").notNull(),
  metadata: json("metadata").notNull(),
  explainData: json("explain_data").notNull().default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScanSchema = createInsertSchema(scans).omit({ 
  id: true, 
  createdAt: true 
});

export type Scan = typeof scans.$inferSelect;
export type InsertScan = z.infer<typeof insertScanSchema>;

// Types for the JSON fields
export interface MorphDetail {
  check: string;
  passed: boolean;
  description: string;
}

export interface ImageMetadata {
  fileType: string;
  creationDate: string;
  deviceModel: string;
  geotag: string;
  software: string;
}

export interface ExplainData {
  textureAnomalies: string;
  edgeInconsistencies: string;
  lightingMismatch: string;
  metadataConflicts: string;
  summary: string;
  heatmapUrl?: string;
}
