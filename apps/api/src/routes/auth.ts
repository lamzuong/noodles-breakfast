import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";

export const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const { password } = (req.body ?? {}) as { password?: unknown };

  if (typeof password !== "string" || password.length === 0) {
    return res.status(400).json({ error: "invalid_body" });
  }

  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "server_not_configured" });
  }

  const [cred] = await db
    .select()
    .from(schema.adminCredentials)
    .where(eq(schema.adminCredentials.id, 1))
    .limit(1);

  if (!cred) {
    return res.status(500).json({ error: "no_credentials_configured" });
  }

  const match = await bcrypt.compare(password, cred.passwordHash);
  if (!match) {
    return res.status(401).json({ error: "invalid_password" });
  }

  const token = jwt.sign({ role: "admin" }, secret, { expiresIn: "7d" });
  return res.json({ token });
});

authRouter.get("/me", (req, res) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "unauthorized" });
  }
  try {
    const decoded = jwt.verify(header.slice(7), process.env.AUTH_SECRET!);
    return res.json({ ok: true, role: (decoded as { role?: string }).role });
  } catch {
    return res.status(401).json({ error: "unauthorized" });
  }
});
