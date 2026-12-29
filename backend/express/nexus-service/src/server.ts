import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB, disconnectDB } from "./db/index.js";

const server = createServer(app);

const start = async () => {
  await connectDB();
  // Internally, app.listen() also creates an HTTP server.
  server.listen(env.PORT, () => {
    console.log(`${env.SERVICE_NAME} running on port ${env.PORT}`);
  });
};

const shutdown = () => {
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
};

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
