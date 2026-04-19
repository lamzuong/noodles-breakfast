import { Router } from "express";
import { and, asc, eq, ne } from "drizzle-orm";
import { db, schema } from "../db/client";

export const menuRouter = Router();

menuRouter.get("/", async (_req, res) => {
  const items = await db
    .select()
    .from(schema.menuItems)
    .where(eq(schema.menuItems.available, true))
    .orderBy(asc(schema.menuItems.sortOrder));
  res.json({ items });
});

menuRouter.get("/:slug", async (req, res) => {
  const [item] = await db
    .select()
    .from(schema.menuItems)
    .where(
      and(
        eq(schema.menuItems.slug, req.params.slug),
        eq(schema.menuItems.available, true),
      ),
    )
    .limit(1);

  if (!item) return res.status(404).json({ error: "not_found" });

  const related = await db
    .select()
    .from(schema.menuItems)
    .where(
      and(
        ne(schema.menuItems.id, item.id),
        eq(schema.menuItems.available, true),
      ),
    )
    .orderBy(asc(schema.menuItems.sortOrder))
    .limit(3);

  res.json({ item, related });
});
