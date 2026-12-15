import path from "node:path";
import express from "express";
import helmet from "helmet";
import healthRoutes from "./routes/health.routes.js";
import { notFound, errorHandler } from "./middlewares/error.js";

const publicDir = path.join(import.meta.dirname, "..", "public");

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "100kb" }));

app.use(healthRoutes);
app.use(express.static(publicDir));

app.use(notFound);
app.use(errorHandler);

export default app;
