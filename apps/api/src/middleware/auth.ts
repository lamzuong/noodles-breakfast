import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const requireAdmin: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "unauthorized" });
  }
  try {
    jwt.verify(header.slice(7), process.env.AUTH_SECRET!);
    next();
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
};
