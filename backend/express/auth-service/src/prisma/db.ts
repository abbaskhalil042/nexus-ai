import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { orm } from "@prisma/orm-family-sql/orm-client";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.js";
import contractJson from "./contract.json" with { type: "json" };
import { env } from "../config/env.js";

export const contract = contractFromJson<Contract>(contractJson);

const client = postgres({
  contract,
  url: env?.DATABASE_URL,
});

export type TransactionClient = {
  orm: ReturnType<typeof orm<Contract>>;
};

type TypedDatabase = typeof client & {
  orm: ReturnType<typeof orm<Contract>>;
  transaction<R>(fn: (tx: TransactionClient) => PromiseLike<R>): Promise<R>;
  close(): Promise<void>;
};

export const db = client as TypedDatabase;

export const connectDB = async () => {
  await db.connect();
  console.log("DB connected successfully");
};

export const disconnectDB = async () => {
  await db.close();
  console.log("db disconnected successfully");
};
