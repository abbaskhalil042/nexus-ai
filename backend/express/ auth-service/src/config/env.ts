import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["production", "test", "development"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(4001),
  DATABASE_URL: z.string().min(1),
  DB_POOL_MAX: z.coerce.number().int().positive().default(10),
});

const safeParsed = envSchema.safeParse(process.env);

if (!safeParsed.success) {
  console.error("Invalid env schema", safeParsed.error.flatten().fieldErrors);
}

export const env = safeParsed.data;
