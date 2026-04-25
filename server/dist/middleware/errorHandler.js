"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.asyncHandler = exports.ForbiddenError = exports.UnauthorizedError = exports.NotFoundError = exports.ValidationError = exports.AppError = void 0;
const logger_1 = __importDefault(require("../utils/logger"));
class AppError extends Error {
    constructor(statusCode, message, details) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.details = details;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    constructor(message, details) {
        super(400, message, details);
        this.name = "ValidationError";
    }
}
exports.ValidationError = ValidationError;
class NotFoundError extends AppError {
    constructor(message, details) {
        super(404, message, details);
        this.name = "NotFoundError";
    }
}
exports.NotFoundError = NotFoundError;
class UnauthorizedError extends AppError {
    constructor(message, details) {
        super(401, message, details);
        this.name = "UnauthorizedError";
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message, details) {
        super(403, message, details);
        this.name = "ForbiddenError";
    }
}
exports.ForbiddenError = ForbiddenError;
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};
exports.asyncHandler = asyncHandler;
const errorHandler = (err, req, res, next) => {
    if (err instanceof AppError) {
        logger_1.default.error(`[${err.name}] ${err.message}`, err.details);
        return res.status(err.statusCode).json({
            success: false,
            statusCode: err.statusCode,
            message: err.message,
            ...(process.env.NODE_ENV === "development" && { details: err.details }),
        });
    }
    logger_1.default.error("Unexpected error", err);
    res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Internal server error",
        ...(process.env.NODE_ENV === "development" && { error: err.message }),
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map