import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class GuidanceController {
    generate: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getHistory: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getLatest: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getNextActions: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getStrengthsAndWeaknesses: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getDomains: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    explain: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    createReport: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getReports: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    checkIntervention: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: GuidanceController;
export default _default;
//# sourceMappingURL=guidanceController.d.ts.map