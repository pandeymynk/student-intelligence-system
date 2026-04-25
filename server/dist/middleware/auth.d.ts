import { Request, Response, NextFunction } from "express";
export interface AuthContext extends Request {
    user?: {
        id: string;
        email: string;
        role: string;
    };
}
export declare const requireAuth: (req: AuthContext, res: Response, next: NextFunction) => void;
export declare const requireRole: (...roles: string[]) => (req: AuthContext, res: Response, next: NextFunction) => void;
export declare const authMiddleware: (req: AuthContext, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map