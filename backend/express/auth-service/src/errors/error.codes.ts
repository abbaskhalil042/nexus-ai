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
const ERROR_CODES: Partial<Record<ErrorCodes, ErrorMessage>> = {
  INVALID_CREDENTIAL: {
    statusCode: 401,
    message: "Credential is not valid",
  },
  USER_NOT_FOUND: {
    statusCode: 404,
    message: "User not found ",
  },
};

export default ERROR_CODES;
