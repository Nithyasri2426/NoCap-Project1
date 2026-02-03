
import { db } from "./db";
import {
  scans,
  type InsertScan,
  type Scan
} from "../../shared/shared/schema.ts";
import { eq } from "drizzle-orm";

export interface IStorage {
  createScan(scan: InsertScan): Promise<Scan>;
  getScan(id: number): Promise<Scan | undefined>;
  getScans(): Promise<Scan[]>;
}

export class DatabaseStorage implements IStorage {
  async createScan(insertScan: InsertScan): Promise<Scan> {
    const [scan] = await db.insert(scans).values(insertScan).returning();
    return scan;
  }

  async getScan(id: number): Promise<Scan | undefined> {
    const [scan] = await db.select().from(scans).where(eq(scans.id, id));
    return scan;
  }

  async getScans(): Promise<Scan[]> {
    return await db.select().from(scans);
  }
}

export const storage = new DatabaseStorage();
