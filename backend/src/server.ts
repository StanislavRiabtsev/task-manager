// ============================================================
//  server.ts – punkt startowy aplikacji Express
// ============================================================

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

import { testConnection } from "./config/database";
import taskRoutes from "./routes/taskRoutes";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ──────────────────────────────────────────────
// Middleware globalne
// ──────────────────────────────────────────────

app.use(helmet());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// ──────────────────────────────────────────────
// Health check
// ──────────────────────────────────────────────

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────

app.use("/api/tasks", taskRoutes);

// ──────────────────────────────────────────────
// Error handlers (muszą być na końcu)
// ──────────────────────────────────────────────

app.use(notFoundHandler);
app.use(errorHandler);

// ──────────────────────────────────────────────
// Start serwera
// ──────────────────────────────────────────────

const startServer = async (): Promise<void> => {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════╗
║   🚀  Task Manager API                  ║
║   Port    : ${PORT}                       ║
║   Env     : ${process.env.NODE_ENV || "development"}               ║
║   Docs    : http://localhost:${PORT}/health ║
╚══════════════════════════════════════════╝
    `);
  });
};

startServer().catch((err) => {
  console.error("❌ Nie udało się uruchomić serwera:", err);
  process.exit(1);
});

export default app;
