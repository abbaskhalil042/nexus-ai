import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "node:crypto";
import { env } from "../config/env.js";

interface AccessTokenPayload extends JwtPayload {
  userId: number;
}
export const generateAccessToken = (userId: number) => {
  return jwt.sign({ userId }, env.JWT_ACCESS_TOKEN, {
    expiresIn: "15m",
  });
};

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  return jwt.verify(token, env.JWT_ACCESS_TOKEN) as AccessTokenPayload;
};

export const generateRefreshToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

export const generateVeficationEmail = () => {
  return crypto.randomBytes(32).toString("hex");
};

export const hashVerificationEmail = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const hashRefreshToken = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
