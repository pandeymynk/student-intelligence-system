import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class SchoolController {
    create: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getById: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    update: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getAtRiskStudents: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getClassPerformance: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getWeeklyReport: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getDashboard: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: SchoolController;
export default _default;
//# sourceMappingURL=schoolController.d.ts.map