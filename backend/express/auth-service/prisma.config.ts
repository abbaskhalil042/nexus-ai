import { config as loadEnv } from "dotenv";
import {
  defineConfig as ormConfig,
  postgres18,
  postgresDriver,
} from "@prisma/orm-postgres/config";
import { definePrismaConfig } from "prisma/config";

const loadedEnv = loadEnv().parsed ?? {};

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: loadedEnv["DATABASE_URL"]!,
    },
  }),
});
