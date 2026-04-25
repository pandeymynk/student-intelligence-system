import { Response } from "express";
import { IAuthenticatedRequest } from "../types";
export declare class StudentController {
    create: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    getById: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getBySchool: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    getProfile: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    bulkCreate: (req: IAuthenticatedRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
    update: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
    delete: (req: IAuthenticatedRequest, res: Response) => Promise<void>;
}
declare const _default: StudentController;
export default _default;
//# sourceMappingURL=studentController.d.ts.map