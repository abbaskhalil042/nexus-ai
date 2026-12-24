import { z } from "zod";
import { loginSchema, registerSchema } from "../../utils/zod.schema";

// What the client sends (validated by zod, plain password)
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

// What the repository writes to the User table (column names, hashed password)
export type CreateUserData = {
  email: string;
  username?: string | null;
  name?: string | null;
  hash_password?: string | null;
  google_id?: string | null;
  profile?: string | null;
  is_email_verified: boolean;
};

export type UserRecord = {
  id: number;
  hash_password: string | null;
  email: string;
  is_email_verified?: boolean;
};

export type GoogleLoginPayload = {
  issuer: string;
  googleId: string;
  email: string;
  name: string;
  avatar: string | null;
  emailVerified: boolean;
};
