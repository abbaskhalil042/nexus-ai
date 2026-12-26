import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  SERVICE_NAME: z.string().min(1).default("api-gateway"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  AUTH_SERVICE_URL: z.url().default("http://localhost:4001"),
  NEXUS_SERVICE_URL: z.url().default("http://localhost:4002"),
  GATEWAY_ORIGIN: z.url().default("http://localhost:3000"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid gateway environment configuration:", result.error.issues);
  process.exit(1);
}

export const env = Object.freeze(result.data);
