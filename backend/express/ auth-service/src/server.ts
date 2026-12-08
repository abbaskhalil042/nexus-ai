import app from "./app";
import { env } from "./config/env";

import { connectDB } from "./prisma/db";

async function main() {
  try {
    await connectDB();

    app.listen(env?.PORT, () => {
      console.log(`Server running on port ${env?.PORT}`);
    });
  } catch (error) {
    console.error("Application startup failed:", error);

    process.exit(1);
  }
}

main();
