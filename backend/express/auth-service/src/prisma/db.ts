import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.js";
import contractJson from "./contract.json" with { type: "json" };
import { env } from "../config/env.js";

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract,
  url: env?.DATABASE_URL,
});

export const connectDB = async () => {
  await db.connect();
  console.log("DB connected successfully");
};

export const disconnectDB = async () => {
  await (db as typeof db & { close(): Promise<void> }).close();
  console.log("db disconnected successfully");
};
