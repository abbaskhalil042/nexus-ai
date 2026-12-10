export type registerUser = {
  email: string;
  username?: string | null;
  name?: string | null;
  hash_password?: string | null;
  provider?: "GOOGLE" | "EMAIL";
  profile?: string | null;
  is_email_verified: boolean;
};

export type logingUser = {
  email: string;
  password: string;
};

export type UserRecord = {
  id: number;
  hash_password: string | null;
  email: string;
};
