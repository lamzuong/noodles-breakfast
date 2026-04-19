import { Router } from "express";
import { asc, eq } from "drizzle-orm";
import type { MenuItem } from "@noodles/shared";
import { db, schema } from "../db/client";
import { requireAdmin } from "../middleware/auth";

export const adminMenuRouter = Router();

adminMenuRouter.use(requireAdmin);

adminMenuRouter.get("/", async (_req, res) => {
  const items = await db
    .select()
    .from(schema.menuItems)
    .orderBy(asc(schema.menuItems.sortOrder));
  res.json({ items });
});

adminMenuRouter.get("/:id", async (req, res) => {
  const [item] = await db
    .select()
    .from(schema.menuItems)
    .where(eq(schema.menuItems.id, req.params.id))
    .limit(1);
  if (!item) return res.status(404).json({ error: "not_found" });
  res.json(item);
});

adminMenuRouter.post("/", async (req, res) => {
  const body = (req.body ?? {}) as Partial<MenuItem>;
  if (!body.nameVi) return res.status(400).json({ error: "missing_field", field: "nameVi" });
  if (!body.nameEn) return res.status(400).json({ error: "missing_field", field: "nameEn" });
  if (body.priceVnd == null) {
    return res.status(400).json({ error: "missing_field", field: "priceVnd" });
  }

  const slug = body.slug?.trim() || slugify(body.nameVi);

  try {
    const [created] = await db
      .insert(schema.menuItems)
      .values({
        slug,
        nameVi: body.nameVi,
        nameEn: body.nameEn,
        descriptionVi: body.descriptionVi ?? "",
        descriptionEn: body.descriptionEn ?? "",
        priceVnd: Number(body.priceVnd),
        sizes: body.sizes && body.sizes.length > 0 ? body.sizes : null,
        imageUrl: body.imageUrl ?? "",
        tags: body.tags ?? [],
        prepTimeMin: body.prepTimeMin ?? null,
        ingredientVi: body.ingredientVi ?? null,
        ingredientEn: body.ingredientEn ?? null,
        caloriesKcal: body.caloriesKcal ?? null,
        available: body.available ?? true,
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();
    res.status(201).json(created);
  } catch (e: unknown) {
    if (isUniqueViolation(e)) {
      return res.status(409).json({ error: "slug_exists" });
    }
    throw e;
  }
});

adminMenuRouter.patch("/:id", async (req, res) => {
  const body = (req.body ?? {}) as Partial<MenuItem>;
  const updates = pickUpdatable(body);
  if (Object.keys(updates).length === 0) {
    const [item] = await db
      .select()
      .from(schema.menuItems)
      .where(eq(schema.menuItems.id, req.params.id))
      .limit(1);
    if (!item) return res.status(404).json({ error: "not_found" });
    return res.json(item);
  }

  const [updated] = await db
    .update(schema.menuItems)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(schema.menuItems.id, req.params.id))
    .returning();
  if (!updated) return res.status(404).json({ error: "not_found" });
  res.json(updated);
});

adminMenuRouter.delete("/:id", async (req, res) => {
  const [deleted] = await db
    .delete(schema.menuItems)
    .where(eq(schema.menuItems.id, req.params.id))
    .returning();
  if (!deleted) return res.status(404).json({ error: "not_found" });
  res.json({ ok: true });
});

const UPDATABLE_FIELDS = [
  "slug",
  "nameVi",
  "nameEn",
  "descriptionVi",
  "descriptionEn",
  "priceVnd",
  "sizes",
  "imageUrl",
  "tags",
  "prepTimeMin",
  "ingredientVi",
  "ingredientEn",
  "caloriesKcal",
  "available",
  "sortOrder",
] as const;

function pickUpdatable(body: Partial<MenuItem>) {
  const result: Record<string, unknown> = {};
  for (const key of UPDATABLE_FIELDS) {
    if (key in body) result[key] = body[key];
  }
  // Normalize empty sizes to null
  if (Array.isArray(result.sizes) && result.sizes.length === 0) {
    result.sizes = null;
  }
  return result;
}

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isUniqueViolation(e: unknown): boolean {
  return (
    typeof e === "object" &&
    e !== null &&
    "code" in e &&
    (e as { code: string }).code === "23505"
  );
}
