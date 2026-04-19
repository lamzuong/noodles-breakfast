import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";

export const aboutRouter = Router();

aboutRouter.get("/", async (_req, res) => {
  const [row] = await db
    .select()
    .from(schema.aboutPage)
    .where(eq(schema.aboutPage.id, 1))
    .limit(1);
  if (!row) return res.status(404).json({ error: "not_found" });
  res.json(row);
});
