import express from "express";
import { env } from "../config/env.js";

const healthRouter = express.Router();

healthRouter.get("/live", (_req, res) => {
  res.status(200).json({
    status: "alive",
    service: env.SERVICE_NAME,
    timestamp: new Date().toISOString(),
  });
});

export default healthRouter;
