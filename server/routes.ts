
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// Mock analysis function to simulate AI detection
function analyzeImage(fileName: string) {
  // Deterministic "random" based on filename length for demo consistency
  const isLikelyAI = fileName.length % 2 === 0; 
  const confidence = isLikelyAI ? 85 + (fileName.length % 15) : 10 + (fileName.length % 20);
  
  return {
    aiProbability: confidence,
    verdict: confidence > 50 ? "Likely AI-Generated" : "Likely Authentic",
    morphDetails: [
      { check: "Facial Symmetry", passed: !isLikelyAI, description: isLikelyAI ? "Subtle inconsistencies detected around the eyes." : "Facial symmetry appears within normal human range." },
      { check: "Background Texture", passed: !isLikelyAI, description: isLikelyAI ? "Minor pixel anomalies found in the background." : "Background texture is consistent." },
      { check: "Lighting & Shadows", passed: true, description: "Lighting direction matches throughout the scene." },
      { check: "Warping Artifacts", passed: !isLikelyAI, description: isLikelyAI ? "Potential warping identified in facial features." : "No significant warping identified." },
    ],
    metadata: {
      fileType: fileName.split('.').pop()?.toUpperCase() || "JPG",
      creationDate: new Date().toISOString().split('T')[0],
      deviceModel: isLikelyAI ? "Unknown" : "iPhone 14 Pro",
      geotag: isLikelyAI ? "Not Present" : "37.7749° N, 122.4194° W",
      software: isLikelyAI ? "Adobe Photoshop" : "Original OEM",
    }
  };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.scans.create.path, async (req, res) => {
    try {
      const input = api.scans.create.input.parse(req.body);
      
      // Perform "Analysis"
      const analysis = analyzeImage(input.fileName);

      const scan = await storage.createScan({
        imageUrl: input.image,
        fileName: input.fileName,
        fileType: input.fileType,
        ...analysis
      });

      res.status(201).json(scan);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.scans.get.path, async (req, res) => {
    const scan = await storage.getScan(Number(req.params.id));
    if (!scan) {
      return res.status(404).json({ message: 'Scan not found' });
    }
    res.json(scan);
  });

  app.get(api.scans.list.path, async (req, res) => {
    const scans = await storage.getScans();
    res.json(scans);
  });

  return httpServer;
}
