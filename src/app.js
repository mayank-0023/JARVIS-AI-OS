import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import routes from "./routes/index.js";

import notFound from "./middleware/notFound.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

// Global Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api", routes);
// Root Route
app.get("/", (req, res) => {
  res.send("🚀 Welcome to JARVIS AI OS");
});

// API Routes
app.use("/api", routes);

// 404 Middleware (Always after routes)
app.use(notFound);

// Error Middleware (Always last)
app.use(errorHandler);

export default app;