import path from "node:path";
import express from "express";
import helmet from "helmet";
import healthRoutes from "./routes/health.routes.js";
import { notFound, errorHandler } from "./middlewares/error.js";
import { sessionMiddleware } from "./config/session.js";
import authRoutes from "./routes/auth.routes.js";
import { csrfProtection } from "./middlewares/csrf.js";

const publicDir = path.join(import.meta.dirname, "..", "public");

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "100kb" }));

app.use(healthRoutes);
app.set("trust proxy", 1);
app.use(express.static(publicDir));
app.use(sessionMiddleware);
app.use(csrfProtection);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
