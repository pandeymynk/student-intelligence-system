import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class BehaviorController {
    record: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getHistory: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getByTag: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getSummary: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getPositiveRecognitions: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getConcerns: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getTrend: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: BehaviorController;
export default _default;
//# sourceMappingURL=behaviorController.d.ts.map