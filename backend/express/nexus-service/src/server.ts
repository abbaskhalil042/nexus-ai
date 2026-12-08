import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";

const server = createServer(app);
// Internally, app.listen() also creates an HTTP server.
server.listen(env.PORT, () => {
  console.log(`${env.SERVICE_NAME} running on port ${env.PORT}`);
});
