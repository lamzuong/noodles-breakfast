import { Router } from "express";
import { eq } from "drizzle-orm";
import type { ShopSettings } from "@noodles/shared";
import { db, schema } from "../db/client";
import { requireAdmin } from "../middleware/auth";

export const adminShopRouter = Router();

adminShopRouter.use(requireAdmin);

const UPDATABLE_FIELDS = [
  "nameVi",
  "nameEn",
  "taglineVi",
  "taglineEn",
  "addressVi",
  "addressEn",
  "phone",
  "phoneDisplay",
  "hoursVi",
  "hoursEn",
  "heroImageUrl",
] as const;

adminShopRouter.patch("/", async (req, res) => {
  const body = (req.body ?? {}) as Partial<ShopSettings>;
  const updates: Record<string, unknown> = {};
  for (const key of UPDATABLE_FIELDS) {
    if (key in body) updates[key] = body[key];
  }

  const [updated] = await db
    .update(schema.shopSettings)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(schema.shopSettings.id, 1))
    .returning();

  if (!updated) return res.status(404).json({ error: "not_found" });
  res.json(updated);
});
