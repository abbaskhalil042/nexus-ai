import express from "express";
import { env } from "../config/env.js";

const healthRoute = express.Router();

healthRoute.get("/live", (req, res) => {
  console.log("  uptime: process.uptime(),", process.uptime());
  return res.status(200).json({
    status: "alive!",
    uptime: process.uptime(),
    service: env.SERVICE_NAME,
    timestamp: new Date().toISOString(),
  });
});

healthRoute.get("/ready", (req, res) => {
  return res.status(200).json({
    status: "ready!",
    service: env.SERVICE_NAME,
    timestamp: new Date().toISOString(),
  });
});

export default healthRoute;
