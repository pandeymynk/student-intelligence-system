import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import { getMockSkillTests } from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class SkillTestController {
  record = async (req: IAuthenticatedRequest, res: Response) => {
    const { studentId, skillName, category = "General", score, testDate } = req.body;
    if (!studentId || !skillName || score === undefined) return fail(res, "studentId, skillName, and score are required", 400);
    const test = {
      id: `skill_${Date.now()}`, studentId, schoolId: "school_demo_1",
      skillName, category, score: Number(score), maxScore: 100,
      testDate: testDate || new Date().toISOString(), notes: null,
    };
    ok(res, test, 201);
  };

  getHistory = async (req: IAuthenticatedRequest, res: Response) => {
    const { limit = "20", offset = "0" } = req.query;
    const all = getMockSkillTests(req.params.studentId);
    const page = all.slice(parseInt(offset as string), parseInt(offset as string) + parseInt(limit as string));
    ok(res, { tests: page, total: all.length });
  };

  getBySkill = async (req: IAuthenticatedRequest, res: Response) => {
    const { skill } = req.query;
    const all = getMockSkillTests(req.params.studentId);
    ok(res, skill ? all.filter((t) => t.skillName === skill) : all);
  };

  getByCategory = async (req: IAuthenticatedRequest, res: Response) => {
    const { category } = req.query;
    const all = getMockSkillTests(req.params.studentId);
    ok(res, category ? all.filter((t) => t.category === category) : all);
  };

  getProfile = async (req: IAuthenticatedRequest, res: Response) => {
    const all = getMockSkillTests(req.params.studentId);
    const byCategory: Record<string, { avg: number; tests: any[] }> = {};
    for (const t of all) {
      if (!byCategory[t.category]) byCategory[t.category] = { avg: 0, tests: [] };
      byCategory[t.category].tests.push(t);
    }
    for (const cat of Object.keys(byCategory)) {
      const tests = byCategory[cat].tests;
      byCategory[cat].avg = Math.round(tests.reduce((s, t) => s + t.score, 0) / tests.length);
    }
    const overallAvg = all.length ? Math.round(all.reduce((s, t) => s + t.score, 0) / all.length) : 0;
    ok(res, { tests: all, byCategory, overallAvg });
  };

  getMonthlyProgress = async (req: IAuthenticatedRequest, res: Response) => {
    const all = getMockSkillTests(req.params.studentId);
    const byMonth: Record<string, number[]> = {};
    for (const t of all) {
      const month = t.testDate.slice(0, 7);
      if (!byMonth[month]) byMonth[month] = [];
      byMonth[month].push(t.score);
    }
    const progress = Object.entries(byMonth).map(([month, scores]) => ({
      month, avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    }));
    ok(res, progress);
  };
}

export default new SkillTestController();
