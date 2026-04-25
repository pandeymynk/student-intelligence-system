import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import { getMockGuidance, getMockStudentProfile } from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class GuidanceController {
  generate = async (req: IAuthenticatedRequest, res: Response) => {
    const { studentId } = req.body;
    if (!studentId) return fail(res, "studentId is required", 400);
    ok(res, getMockGuidance(studentId), 201);
  };

  getHistory = async (req: IAuthenticatedRequest, res: Response) => {
    const guidance = getMockGuidance(req.params.studentId);
    ok(res, { records: [guidance], total: 1 });
  };

  getLatest = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, getMockGuidance(req.params.studentId));
  };

  getNextActions = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, { nextActions: getMockGuidance(req.params.studentId).nextActions });
  };

  getStrengthsAndWeaknesses = async (req: IAuthenticatedRequest, res: Response) => {
    const g = getMockGuidance(req.params.studentId);
    ok(res, { strengths: g.strengths, weaknesses: g.weaknesses, learningStyle: g.learningStyle });
  };

  getDomains = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, { suggestedDomains: getMockGuidance(req.params.studentId).careerDomains });
  };

  explain = async (req: IAuthenticatedRequest, res: Response) => {
    const { insightKey, context } = req.body;
    if (!insightKey || !context) return fail(res, "insightKey and context are required", 400);
    ok(res, {
      explanation: `Insight "${insightKey}": Based on the student's tracked data over time, ${context.toLowerCase().includes("strength")
        ? "consistent high performance in this area demonstrates a natural aptitude and strong foundation."
        : "this area shows room for growth with targeted practice and mentorship."}`,
    });
  };

  createReport = async (req: IAuthenticatedRequest, res: Response) => {
    const { studentId, reportType = "Monthly", isPremium = false } = req.body;
    if (!studentId) return fail(res, "studentId is required", 400);
    const g = getMockGuidance(studentId);
    ok(res, { ...g, reportType, isPremium, id: `report_${Date.now()}` }, 201);
  };

  getReports = async (req: IAuthenticatedRequest, res: Response) => {
    const guidance = getMockGuidance(req.params.studentId);
    const reports = [{ ...guidance, reportType: "Monthly Analysis" }, { ...guidance, id: `guidance_${req.params.studentId}_prev`, reportType: "Quarterly Review", createdAt: new Date(Date.now() - 90 * 86400000).toISOString() }];
    ok(res, { reports, count: reports.length });
  };

  checkIntervention = async (req: IAuthenticatedRequest, res: Response) => {
    const profile = getMockStudentProfile(req.params.studentId);
    const avg = profile.summary?.averageMarks ?? 70;
    ok(res, {
      studentId: req.params.studentId,
      needsIntervention: avg < 55,
      riskLevel: avg < 45 ? "high" : avg < 55 ? "medium" : "low",
      reason: avg < 55 ? `Average marks (${avg}%) below threshold` : "Student is performing within normal range",
    });
  };
}

export default new GuidanceController();
