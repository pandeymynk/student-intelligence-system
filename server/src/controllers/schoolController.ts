import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import {
  MOCK_SCHOOL,
  getMockSchoolDashboard,
  getMockAtRiskStudents,
  getMockWeeklyReport,
} from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class SchoolController {
  create = async (req: IAuthenticatedRequest, res: Response) => {
    const { name, location, city, state, pincode } = req.body;
    if (!name || !location || !city || !state) return fail(res, "name, location, city, and state are required", 400);
    const school = { ...MOCK_SCHOOL, id: `school_${Date.now()}`, name, location, city, state, pincode, adminId: req.user!.id };
    ok(res, school, 201);
  };

  getById = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, req.params.id === MOCK_SCHOOL.id ? MOCK_SCHOOL : { ...MOCK_SCHOOL, id: req.params.id });
  };

  update = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, { ...MOCK_SCHOOL, ...req.body, id: req.params.id, updatedAt: new Date().toISOString() });
  };

  getAtRiskStudents = async (req: IAuthenticatedRequest, res: Response) => {
    const atRisk = getMockAtRiskStudents(req.params.schoolId);
    ok(res, { atRiskStudents: atRisk, count: atRisk.length });
  };

  getClassPerformance = async (req: IAuthenticatedRequest, res: Response) => {
    const dash = getMockSchoolDashboard(req.params.schoolId);
    ok(res, dash.class_performance);
  };

  getWeeklyReport = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, getMockWeeklyReport(req.params.schoolId));
  };

  getDashboard = async (req: IAuthenticatedRequest, res: Response) => {
    const dash = getMockSchoolDashboard(req.params.schoolId);
    const atRisk = getMockAtRiskStudents(req.params.schoolId);
    ok(res, {
      school: MOCK_SCHOOL,
      dashboard: {
        at_risk_count: atRisk.length,
        at_risk_students: atRisk.slice(0, 5),
        class_performance: dash.class_performance,
        total_students: dash.totalStudents,
        avg_performance: dash.avgPerformance,
        new_enrollments: dash.newEnrollments,
      },
    });
  };
}

export default new SchoolController();
