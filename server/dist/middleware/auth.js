"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = exports.requireRole = exports.requireAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const logger_1 = __importDefault(require("../utils/logger"));
const errorHandler_1 = require("./errorHandler");
const requireAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            throw new errorHandler_1.UnauthorizedError("Missing or invalid authorization header");
        }
        const token = authHeader.slice(7);
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || "secret");
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
        };
        next();
    }
    catch (error) {
        logger_1.default.error("Authentication error", error);
        res.status(401).json({
            success: false,
            statusCode: 401,
            message: "Unauthorized",
        });
    }
};
exports.requireAuth = requireAuth;
const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            logger_1.default.warn(`Access denied for user ${req.user?.id} with role ${req.user?.role}`);
            res.status(403).json({
                success: false,
                statusCode: 403,
                message: "Forbidden",
            });
            return;
        }
        next();
    };
};
exports.requireRole = requireRole;
// Alias for requireAuth
exports.authMiddleware = exports.requireAuth;
//# sourceMappingURL=auth.js.map