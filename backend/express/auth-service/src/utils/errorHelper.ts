import { AppError } from "../errors/app.error";
import ERROR_CODES, { ErrorCodes } from "../errors/error.codes";

export const throwAppError = (code: ErrorCodes): never => {
  const { message, statusCode } = ERROR_CODES[code];

  throw new AppError(message, statusCode);
};
