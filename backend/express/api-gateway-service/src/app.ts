import cors from "cors";
import express from "express";
import helmet from "helmet";
import { createProxyMiddleware } from "http-proxy-middleware";
import { env } from "./config/env.js";
import healthRouter from "./routes/health.routes.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());
app.use(
  cors({
    origin: env.GATEWAY_ORIGIN,
    credentials: true,
  }),
);

app.use("/api/v1/health", healthRouter);

app.use(
  "/api/v1/auth",
  createProxyMiddleware({
    target: env.AUTH_SERVICE_URL,
    changeOrigin: true,
    xfwd: true,
    secure: env.NODE_ENV === "production",
    pathRewrite: (path) => `/api/v1/auth${path}`,
  }),
);

app.use(
  "/api/v1/core",
  createProxyMiddleware({
    target: env.NEXUS_SERVICE_URL,
    changeOrigin: true,
    xfwd: true,
    secure: env.NODE_ENV === "production",
    pathRewrite: (path) => `/api/v1${path}`,
  }),
);

app.use((_req, res) => {
  res.status(404).json({ status: false, message: "Route not found" });
});

export default app;
