import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/app.error";

//? unknown is safer than any because it forces us to check a value's type before using it, while any disables type checking.

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res?.headersSent) {
    // throw new AppError("header already been sent", 500);
    return next(error);
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      status: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    status: false,
    message: "Internal server error",
  });
};
