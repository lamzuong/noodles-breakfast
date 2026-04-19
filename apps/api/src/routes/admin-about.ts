import { Router } from "express";
import { eq } from "drizzle-orm";
import type { AboutPage } from "@noodles/shared";
import { db, schema } from "../db/client";
import { requireAdmin } from "../middleware/auth";

export const adminAboutRouter = Router();

adminAboutRouter.use(requireAdmin);

const UPDATABLE_FIELDS = [
  "headingVi",
  "headingEn",
  "subtitleVi",
  "subtitleEn",
  "paragraphsVi",
  "paragraphsEn",
  "valuesHeadingVi",
  "valuesHeadingEn",
  "values",
  "heroImageUrl",
] as const;

adminAboutRouter.patch("/", async (req, res) => {
  const body = (req.body ?? {}) as Partial<AboutPage>;
  const updates: Record<string, unknown> = {};
  for (const key of UPDATABLE_FIELDS) {
    if (key in body) updates[key] = body[key];
  }

  const [updated] = await db
    .update(schema.aboutPage)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(schema.aboutPage.id, 1))
    .returning();

  if (!updated) return res.status(404).json({ error: "not_found" });
  res.json(updated);
});
