import ERROR_CODES from "./error.codes";

export class AppError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number,
    readonly isOperational: boolean = true,
  ) {
    super(message);

    this.name = AppError.name;
    this.statusCode = statusCode;
    this.isOperational = true;
    this.message = message;
    Error.captureStackTrace(this, this.constructor);
  }

  static from(erroCode: string): AppError {
    if (!Object.hasOwn(ERROR_CODES, erroCode)) {
      throw new AppError("Internal server Error", 500);
    }

    const code = ERROR_CODES[erroCode as keyof typeof ERROR_CODES];

    // return code;
    return new AppError(code.message, code.statusCode);
  }
}
// AppError.from("INVALID_CREDENTIAL"); -> retrurn
// {
//     statuscode:401
//     message:'not found '
// }

// AppError.from('INVALID_CREDENTIAL',{
//     statuscode:401
//     message:'not found '
// })
