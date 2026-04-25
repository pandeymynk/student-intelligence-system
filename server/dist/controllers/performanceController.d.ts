import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class PerformanceController {
    record: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getHistory: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getBySubject: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getSubjectTrend: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    bulkImport: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getComparison: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: PerformanceController;
export default _default;
//# sourceMappingURL=performanceController.d.ts.map