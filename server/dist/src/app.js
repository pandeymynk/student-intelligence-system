"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const errorHandler_1 = require("./middleware/errorHandler");
const auth_1 = __importDefault(require("./routes/auth"));
const students_1 = __importDefault(require("./routes/students"));
const school_1 = __importDefault(require("./routes/school"));
const performance_1 = __importDefault(require("./routes/performance"));
const behavior_1 = __importDefault(require("./routes/behavior"));
const skillTests_1 = __importDefault(require("./routes/skillTests"));
const guidance_1 = __importDefault(require("./routes/guidance"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const logger_1 = __importDefault(require("./utils/logger"));
const app = (0, express_1.default)();
// CORS setup
const corsOptions = {
    origin: [
        "https://localhost:5173",
        "http://localhost:5173",
        "https://localhost:5174",
        "http://localhost:5174",
        "https://localhost:5175",
        "http://localhost:5175",
        "http://localhost:3000",
    ],
    credentials: true,
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ limit: "10mb", extended: true }));
// Request logging middleware
app.use((req, res, next) => {
    logger_1.default.info(`${req.method} ${req.path}`);
    next();
});
// Health check
app.get("/health", (0, errorHandler_1.asyncHandler)(async (req, res) => {
    res.status(200).json({
        success: true,
        statusCode: 200,
        data: { status: "ok", timestamp: new Date().toISOString() },
        timestamp: new Date().toISOString(),
    });
}));
// Routes
app.use("/auth", auth_1.default);
app.use("/students", students_1.default);
app.use("/school", school_1.default);
app.use("/marks", performance_1.default);
app.use("/behavior", behavior_1.default);
app.use("/skills", skillTests_1.default);
app.use("/guidance", guidance_1.default);
app.use("/notifications", notification_routes_1.default);
app.use("/payments", payment_routes_1.default);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        statusCode: 404,
        error: `Route ${req.path} not found`,
        timestamp: new Date().toISOString(),
    });
});
// Error handler (must be last)
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map