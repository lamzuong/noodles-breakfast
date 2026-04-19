import { Router } from "express";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";
import { requireAdmin } from "../middleware/auth";

export const adminAuthRouter = Router();

adminAuthRouter.use(requireAdmin);

adminAuthRouter.post("/change-password", async (req, res) => {
  const { currentPassword, newPassword } = (req.body ?? {}) as {
    currentPassword?: unknown;
    newPassword?: unknown;
  };

  if (
    typeof currentPassword !== "string" ||
    typeof newPassword !== "string"
  ) {
    return res.status(400).json({ error: "invalid_body" });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ error: "password_too_short" });
  }
  if (newPassword === currentPassword) {
    return res.status(400).json({ error: "password_unchanged" });
  }

  const [cred] = await db
    .select()
    .from(schema.adminCredentials)
    .where(eq(schema.adminCredentials.id, 1))
    .limit(1);

  if (!cred) {
    return res.status(500).json({ error: "no_credentials_configured" });
  }

  const match = await bcrypt.compare(currentPassword, cred.passwordHash);
  if (!match) {
    return res.status(401).json({ error: "invalid_current_password" });
  }

  const newHash = await bcrypt.hash(newPassword, 10);
  await db
    .update(schema.adminCredentials)
    .set({ passwordHash: newHash, updatedAt: new Date() })
    .where(eq(schema.adminCredentials.id, 1));

  res.json({ ok: true });
});
