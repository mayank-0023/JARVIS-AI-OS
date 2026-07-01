import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

const startServer = async () => {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(`
====================================
JARVIS AI OS Backend Started
Environment : ${env.NODE_ENV}
Server      : http://localhost:${env.PORT}
====================================
`);
  });
};

startServer();
