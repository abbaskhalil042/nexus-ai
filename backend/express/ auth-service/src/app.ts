import express from "express";
import cors from "cors";
import helmet from "helmet";
import { errorMiddleware } from "./middlewares/app.error.middleware";

const app = express();

app.use(cors());
app.use(helmet());

// Adds headers: Access-Control-Allow-Origin: *
//enabling cors for a single route
const corsOption = {
  origin: "http://localhost:3000",
  optionSuccessStatus: 200,
};
app.get("/products/:id", cors(corsOption), function (req, res, next) {
  res.json({ msg: "Hello" });
});

app.get("/api/v1/health", (req, res) => {
  return res.status(200).json({
    status: true,
    message: "Healthy",
  });
});

app.get("/api/v1/ready", (req, res) => {
  return res.status(200).json({
    status: true,
    message: "Ready!",
  });
});

app.use(errorMiddleware);

export default app;
