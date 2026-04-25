import express, { Request, Response } from "express";
import cors from "cors";
import { errorHandler, asyncHandler } from "./middleware/errorHandler";
import authRoutes from "./routes/auth";
import studentRoutes from "./routes/students";
import schoolRoutes from "./routes/school";
import performanceRoutes from "./routes/performance";
import behaviorRoutes from "./routes/behavior";
import skillTestRoutes from "./routes/skillTests";
import guidanceRoutes from "./routes/guidance";
import notificationRoutes from "./routes/notification.routes";
import paymentRoutes from "./routes/payment.routes";
import logger from "./utils/logger";

const app = express();

// CORS setup (env-driven)
const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.VITE_API_URL,
  "http://localhost:5173",
  "https://localhost:5173",
  "http://localhost:5174",
  "https://localhost:5174",
  "http://localhost:5175",
  "https://localhost:5175",
  "http://localhost:3000",
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get(
  "/health",
  asyncHandler(async (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      statusCode: 200,
      data: { status: "ok", timestamp: new Date().toISOString() },
      timestamp: new Date().toISOString(),
    });
  }),
);

// Routes
app.use("/auth", authRoutes);
app.use("/students", studentRoutes);
app.use("/school", schoolRoutes);
app.use("/marks", performanceRoutes);
app.use("/behavior", behaviorRoutes);
app.use("/skills", skillTestRoutes);
app.use("/guidance", guidanceRoutes);
app.use("/notifications", notificationRoutes);
app.use("/payments", paymentRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    error: `Route ${req.path} not found`,
    timestamp: new Date().toISOString(),
  });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;
