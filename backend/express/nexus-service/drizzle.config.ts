import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { env } from "./src/config/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/modules/**/model.ts",
  out: "./drizzle",
  dbCredentials: {
    url: env?.DATABASE_URL!,
  },
});

env;
