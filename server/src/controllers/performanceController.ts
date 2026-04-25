import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import { getMockPerformanceRecords } from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class PerformanceController {
  record = async (req: IAuthenticatedRequest, res: Response) => {
    const { studentId, schoolId, subject, marks, totalMarks = 100, examType = "Unit Test", examDate } = req.body;
    if (!studentId || !schoolId || !subject || marks === undefined || !examDate)
      return fail(res, "studentId, schoolId, subject, marks, and examDate are required", 400);
    const record = {
      id: `perf_${Date.now()}`, studentId, schoolId, subject,
      marks: Number(marks), totalMarks: Number(totalMarks),
      percentage: Math.round((Number(marks) / Number(totalMarks)) * 100),
      examType, examDate, createdAt: new Date().toISOString(),
    };
    ok(res, record, 201);
  };

  getHistory = async (req: IAuthenticatedRequest, res: Response) => {
    const { limit = "50", offset = "0" } = req.query;
    const all = getMockPerformanceRecords(req.params.studentId, 100);
    const page = all.slice(parseInt(offset as string), parseInt(offset as string) + parseInt(limit as string));
    ok(res, { records: page, total: all.length });
  };

  getBySubject = async (req: IAuthenticatedRequest, res: Response) => {
    const { subject } = req.query;
    const all = getMockPerformanceRecords(req.params.studentId, 100);
    ok(res, subject ? all.filter((r) => r.subject === subject) : all);
  };

  getSubjectTrend = async (req: IAuthenticatedRequest, res: Response) => {
    const { subject } = req.query;
    const all = getMockPerformanceRecords(req.params.studentId, 100);
    const filtered = subject ? all.filter((r) => r.subject === subject) : all;
    const trend = filtered.map((r) => ({ date: r.examDate, percentage: r.percentage, examType: r.examType }));
    ok(res, { subject: subject || "All", trend });
  };

  bulkImport = async (req: IAuthenticatedRequest, res: Response) => {
    const { schoolId, csvContent } = req.body;
    if (!schoolId || !csvContent) return fail(res, "schoolId and csvContent are required", 400);
    ok(res, { imported: 0, skipped: 0, message: "Bulk import accepted (demo mode — no DB write)" });
  };

  getComparison = async (req: IAuthenticatedRequest, res: Response) => {
    const { subject } = req.query;
    const subjects = subject
      ? [subject as string]
      : ["Mathematics", "Science", "English", "Hindi", "Social Studies"];
    const stats = subjects.map((s) => ({ subject: s, schoolAverage: 73, topScore: 98, bottomScore: 35 }));
    ok(res, stats);
  };
}

export default new PerformanceController();
