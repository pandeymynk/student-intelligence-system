"use strict";
// server/src/index.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const logger_1 = __importDefault(require("./utils/logger"));
const PORT = process.env.API_PORT || 5000;
const server = app_1.default.listen(PORT, () => {
    logger_1.default.info(`Server is running on port ${PORT}`);
    logger_1.default.info(`Environment: ${process.env.NODE_ENV || "development"}`);
    logger_1.default.info(`Health check: GET http://localhost:${PORT}/health`);
});
// Graceful shutdown
process.on("SIGTERM", () => {
    logger_1.default.info("SIGTERM received. Shutting down gracefully...");
    server.close(() => {
        logger_1.default.info("Server closed");
        process.exit(0);
    });
});
process.on("SIGINT", () => {
    logger_1.default.info("SIGINT received. Shutting down gracefully...");
    server.close(() => {
        logger_1.default.info("Server closed");
        process.exit(0);
    });
});
// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
    logger_1.default.error("Uncaught Exception:", error);
    process.exit(1);
});
// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
    logger_1.default.error("Unhandled Rejection at: " + promise + " reason: " + reason);
    process.exit(1);
});
exports.default = server;
//# sourceMappingURL=index.js.map