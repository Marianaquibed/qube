import { Router } from "express";
import { pool } from "../config/db.js";

const router = Router();

router.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", db: "up" });
  } catch (err) {
    console.error(
      JSON.stringify({
        at: new Date().toISOString(),
        route: "/health",
        status: 503,
        code: err.code ?? err.name,
      }),
    );
    res.status(503).json({ status: "degraded", db: "down" });
  }
});

export default router;
