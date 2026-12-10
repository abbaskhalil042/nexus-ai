import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["production", "test", "development"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(4001),
  DATABASE_URL: z.string().min(1),
  DB_POOL_MAX: z.coerce.number().int().positive().default(10),
  JWT_SECRET: z.string().min(1),
  JWT_ACCESS_TOKEN: z.string().min(1),
  JWT_REFRESH_TOKEN: z.string().min(1),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_CALLBACK_URL: z.string().min(1),
});

export const env = envSchema.parse(process.env);
