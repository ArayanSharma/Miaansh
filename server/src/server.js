import mongoose from "mongoose";

import { initializeStorage } from "./config/storage.js";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

let server;

const reportFailure = (message, error) => {
  if (env.NODE_ENV === "production") {
    console.error(message);
  } else {
    console.error(message, error.message);
  }
};

const startServer = async () => {
  try {
    await initializeStorage();
    await connectDB();

    server = app.listen(env.PORT, () => {
      console.log(`Miaansh Aviation API listening on port ${env.PORT} (${env.NODE_ENV})`);
    });

    server.on("error", (error) => {
      reportFailure("HTTP server error", error);
      process.exit(1);
    });
  } catch (error) {
    reportFailure("Server startup failed", error);
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  console.log(`${signal} received. Shutting down...`);

  const timeout = setTimeout(() => process.exit(1), 10000);
  timeout.unref();

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    }

    await mongoose.disconnect();
    console.log("Server and database connection closed");
    process.exit(0);
  } catch (error) {
    reportFailure("Shutdown failed", error);
    process.exit(1);
  }
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

startServer();
