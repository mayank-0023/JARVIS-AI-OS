import dotenv from "dotenv";

const result = dotenv.config();

if (result.error) {
  throw new Error(`Failed to load .env file: ${result.error.message}`);
}

const requiredEnvVars = ["MONGODB_URI", "JWT_SECRET"];

for (const key of requiredEnvVars) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 5000,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  DNS_SERVERS: process.env.DNS_SERVERS,
};
