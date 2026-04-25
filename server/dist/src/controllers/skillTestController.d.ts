import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class SkillTestController {
    record: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getHistory: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getBySkill: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getByCategory: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getProfile: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getMonthlyProgress: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: SkillTestController;
export default _default;
//# sourceMappingURL=skillTestController.d.ts.map