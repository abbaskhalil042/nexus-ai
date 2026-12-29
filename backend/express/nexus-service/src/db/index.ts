import { sql } from "drizzle-orm";
import { createPool, drizzle } from "drizzle-orm/postgres";
import { env } from "../config/env.js";

const pool = createPool(env.DATABASE_URL);

export const db = drizzle({ client: pool });

export const connectDB = async () => {
  await db.execute(sql`select 1`);
  console.log("DB connected successfully");
};

export const disconnectDB = async () => {
  await pool.end();
  console.log("DB disconnected successfully");
};
