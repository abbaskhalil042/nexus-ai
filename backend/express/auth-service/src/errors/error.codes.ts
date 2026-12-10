export type ErrorCodes =
  | "UNAUTHORIZED"
  | "USER_NOT_FOUND"
  | "USER_ALREADY_EXIST"
  | "PASSWORD_MISMATCHED"
  | "TOKEN_NOT_VALID"
  | "TOKEN_EXPIRED"
  | "EMAIL_NOT_VERIFIED"
  | "INVALID_CREDENTIAL";

type ErrorMessage = {
  statusCode: number;
  message: string;
};

const ERROR_CODES: Record<ErrorCodes, ErrorMessage> = {
  UNAUTHORIZED: {
    statusCode: 401,
    message: "You are not authorized to perform this action",
  },

  USER_NOT_FOUND: {
    statusCode: 404,
    message: "User not found",
  },

  USER_ALREADY_EXIST: {
    statusCode: 409,
    message: "User already exists",
  },

  PASSWORD_MISMATCHED: {
    statusCode: 401,
    message: "Password does not match",
  },

  TOKEN_NOT_VALID: {
    statusCode: 401,
    message: "Token is not valid",
  },

  TOKEN_EXPIRED: {
    statusCode: 401,
    message: "Token has expired",
  },

  EMAIL_NOT_VERIFIED: {
    statusCode: 403,
    message: "Email address is not verified",
  },

  INVALID_CREDENTIAL: {
    statusCode: 401,
    message: "Invalid credentials",
  },
};

export default ERROR_CODES;
