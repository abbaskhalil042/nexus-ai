// app.ts -> will be responsible for middleware , security routing and error handling
//server.ts -> start server, graceful shutdown, Connect dependencies, Process signals
// Single Responsibility Principle (SRP)

import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/env.js";
import healthRoute from "./routes/health.routes.js";

const app = express();

// Disable Express technology disclosure
app.disable("X-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.CORE_ORIGIN,
  }),
);

app.use(
  express.json({
    limit: "1mb",
  }),
);

app.use("/api/v1/health", healthRoute);

export default app;
