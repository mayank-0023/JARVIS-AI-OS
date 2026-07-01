import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env.js";

const configureDns = () => {
  if (!env.DNS_SERVERS) return;

  const servers = env.DNS_SERVERS
    .split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  if (servers.length > 0) {
    dns.setServers(servers);
    console.log("🌐 DNS Servers:", servers.join(", "));
  }
};

export const connectDB = async () => {
  try {
    configureDns();

    const conn = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`
====================================
🍃 MongoDB Connected Successfully
📦 Database : ${conn.connection.name}
🖥️ Host      : ${conn.connection.host}
====================================
`);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);
    process.exit(1);
  }
};