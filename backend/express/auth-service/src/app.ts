import express from "express";
import session from "express-session";
import cors from "cors";
import helmet from "helmet";
import { errorMiddleware } from "./middlewares/app.error.middleware";
import { env } from "./config/env";
import Passport from "./config/google.config";

import cookieParser from "cookie-parser";
import authRouter from "./modules/users/user.route";

/*
- express-session maintains the temporary OAuth session.
- passport.initialize() initializes Passport.
- passport.session() is omitted because you don't want Passport to maintain persistent login sessions.
- Your own authentication middleware validates AT and RT.
 */

const app = express();

app.disable("x-powered-by");
app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(
  session({
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 10 * 60 * 1000,
    },
  }),
);

app.use(Passport.initialize());
app.use(cookieParser());

// Adds headers: Access-Control-Allow-Origin: *
//enabling cors for a single route
const corsOption = {
  origin: "http://localhost:3000",
  optionSuccessStatus: 200,
};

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

// auth router
app.use("/api/v1/auth", authRouter);

app.use(errorMiddleware);

export default app;
