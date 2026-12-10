import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateAccessToken = (userId: number) => {
  return jwt.sign({ userId }, env.JWT_ACCESS_TOKEN, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = (userId: number) => {
  return jwt.sign({ userId }, env.JWT_REFRESH_TOKEN, {
    expiresIn: "10d",
  });
};
