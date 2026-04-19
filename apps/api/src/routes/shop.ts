import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";

export const shopRouter = Router();

shopRouter.get("/", async (_req, res) => {
  const [shop] = await db
    .select()
    .from(schema.shopSettings)
    .where(eq(schema.shopSettings.id, 1))
    .limit(1);

  if (!shop) return res.status(404).json({ error: "not_found" });
  res.json(shop);
});
