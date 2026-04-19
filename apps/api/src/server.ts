import "dotenv/config";
import express from "express";
import cors from "cors";
import { menuRouter } from "./routes/menu";
import { shopRouter } from "./routes/shop";
import { aboutRouter } from "./routes/about";
import { authRouter } from "./routes/auth";
import { adminMenuRouter } from "./routes/admin-menu";
import { adminShopRouter } from "./routes/admin-shop";
import { adminAboutRouter } from "./routes/admin-about";
import { adminAuthRouter } from "./routes/admin-auth";

const app = express();

const origins = (
  process.env.CORS_ORIGINS ??
  "http://localhost:3000,http://localhost:3001"
)
  .split(",")
  .map((s) => s.trim());

app.use(cors({ origin: origins, credentials: true }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRouter);
app.use("/api/menu", menuRouter);
app.use("/api/shop", shopRouter);
app.use("/api/about", aboutRouter);
app.use("/api/admin/menu", adminMenuRouter);
app.use("/api/admin/shop", adminShopRouter);
app.use("/api/admin/about", adminAboutRouter);
app.use("/api/admin/auth", adminAuthRouter);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`);
});
