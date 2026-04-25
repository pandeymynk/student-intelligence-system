// server/src/types/index.ts

import { Request } from "express";

// Request/Response types
export interface IAuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends AuthRequest {
  firstName: string;
  lastName: string;
  role: "STUDENT" | "PARENT" | "COUNSELOR" | "SCHOOL_ADMIN";
}

export interface AuthResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data?: {
    token: string;
    user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      role: string;
      avatar?: string;
    };
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message?: string;
  data?: T;
  timestamp?: string;
}

export interface IApiResponse<T = any> extends ApiResponse<T> {}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
}
