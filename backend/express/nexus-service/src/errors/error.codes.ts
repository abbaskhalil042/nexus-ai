type ErrorCode =
  | "INTERNAL_ERROR"
  | "VALIDATION_ERROR"
  | "NOT_FOUND"
  | "UNAUTHORIZED"
  | "INVALID_CREDENTIALS"
  | "FORBIDDEN"
  | "FORBIDDEN"
  | "RATE_LIMIT_EXCEEDED"
  | "IDEMPOTENCY_CONFLICT"
  | "PAYMENT_NOT_FOUND"
  | "PAYMENT_ALREADY_COMPLETED"
  | "PAYMENT_SIGNATURE_MISMATCH"
  | "ORDER_ALREADY_EXISTS"
  | "INVALID_CREDENTIALS"
  | "TOKEN_EXPIRED"
  | "REFRESH_TOKEN_NOT_FOUND";

type ErrorTypes = {
  statusCode: number;
  message: string;
};

// Using Partial makes TypeScript aware that the key might not exist.
export const errorCode: Partial<Record<ErrorCode, ErrorTypes>> = Object.freeze({
  // generic error
  INTERNAL_ERROR: {
    statusCode: 500,
    message: "An unexpected error occurred",
  },
  VALIDATION_ERROR: {
    statusCode: 400,
    message: "Request validation failed",
  },
  NOT_FOUND: {
    statusCode: 404,
    message: "Resource not found",
  },
  UNAUTHORIZED: {
    statusCode: 401,
    message: "Authentication required",
  },
  FORBIDDEN: {
    statusCode: 403,
    message: "Insufficient permissions",
  },

  // ! Rate Limiting & Idempotency
  RATE_LIMIT_EXCEEDED: {
    statusCode: 429,
    message: "Too many requests",
  },
  IDEMPOTENCY_CONFLICT: {
    statusCode: 409,
    message: "A request with this idempotency key is already being processed",
  },

  // ! Payment
  PAYMENT_NOT_FOUND: {
    statusCode: 404,
    message: "Payment record not found",
  },
  PAYMENT_ALREADY_COMPLETED: {
    statusCode: 400,
    message: "Payment has already been completed",
  },
  PAYMENT_SIGNATURE_MISMATCH: {
    statusCode: 400,
    message: "Payment signature verification failed",
  },
  ORDER_ALREADY_EXISTS: {
    statusCode: 400,
    message: "A payment order already exists for this booking",
  },

  // ! Auth
  INVALID_CREDENTIALS: {
    statusCode: 401,
    message: "Invalid email or password",
  },
  TOKEN_EXPIRED: {
    statusCode: 401,
    message: "Token has expired",
  },
  REFRESH_TOKEN_NOT_FOUND: {
    statusCode: 403,
    message: "Refresh token not found or revoked",
  },
});
