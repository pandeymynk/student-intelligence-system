import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import logger from "../utils/logger";
import { UnauthorizedError } from "./errorHandler";

export interface AuthContext extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    schoolId?: string;
    firstName?: string;
    lastName?: string;
  };
}

export const requireAuth = (
  req: AuthContext,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing or invalid authorization header");
    }

    const token = authHeader.slice(7);
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your-secret-key",
    ) as any;

    req.user = {
      id: decoded.id || decoded.userId || decoded.sub,
      email: decoded.email,
      role: decoded.role,
      schoolId: decoded.schoolId,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
    };

    if (!req.user.id) {
      throw new UnauthorizedError("Invalid token payload");
    }

    next();
  } catch (error) {
    logger.error("Authentication error", error);
    res.status(401).json({
      success: false,
      statusCode: 401,
      message: "Unauthorized",
    });
  }
};

export const requireRole = (...roles: string[]) => {
  return (req: AuthContext, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      logger.warn(
        `Access denied for user ${req.user?.id} with role ${req.user?.role}`,
      );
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

// Alias for requireAuth
export const authMiddleware = requireAuth;
