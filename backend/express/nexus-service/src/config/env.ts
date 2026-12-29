import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  SERVICE_NAME: z.string().min(1).default("core-api"),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  AI_SERVICE_URL: z.url(),
  CORE_ORIGIN: z.url(),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.log(
    "Invalid environment configuration:",
    result.error.issues.map(({ path, message }) => {
      field: (path.join("."), message);
    }),
  );
  process.exit(1);
}

export const env = Object.freeze(result.data);
