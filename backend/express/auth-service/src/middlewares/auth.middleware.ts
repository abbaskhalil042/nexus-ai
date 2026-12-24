import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/tokens";
import { throwAppError } from "../utils/errorHelper";
import jwt from "jsonwebtoken";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      throwAppError("UNAUTHORIZED");
      return;
    }

    const payload = verifyAccessToken(token);

    req.user = {
      id: payload.userId,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return throwAppError("TOKEN_EXPIRED");
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return throwAppError("TOKEN_NOT_VALID");
    }
    next(error);
  }
};
