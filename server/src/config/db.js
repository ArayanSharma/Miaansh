import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env.js";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectDB = async () => {
  await mongoose.connect(env.MONGODB_URI);
  console.log("MongoDB connected");
};
