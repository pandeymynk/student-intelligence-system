import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import { getMockBehaviorRecords } from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class BehaviorController {
  record = async (req: IAuthenticatedRequest, res: Response) => {
    const { studentId, tag, severity = "Normal", description, incidentDate } = req.body;
    if (!studentId || !tag) return fail(res, "studentId and tag are required", 400);
    const record = {
      id: `beh_${Date.now()}`, studentId, schoolId: "school_demo_1",
      tag, severity, description: description || "", incidentDate: incidentDate || new Date().toISOString(),
      reportedBy: `${req.user?.firstName || "Admin"} ${req.user?.lastName || ""}`.trim(),
    };
    ok(res, record, 201);
  };

  getHistory = async (req: IAuthenticatedRequest, res: Response) => {
    const { limit = "20", offset = "0" } = req.query;
    const all = getMockBehaviorRecords(req.params.studentId);
    const page = all.slice(parseInt(offset as string), parseInt(offset as string) + parseInt(limit as string));
    ok(res, { records: page, total: all.length });
  };

  getByTag = async (req: IAuthenticatedRequest, res: Response) => {
    const { tag } = req.query;
    const all = getMockBehaviorRecords(req.params.studentId);
    ok(res, tag ? all.filter((r) => r.tag === tag) : all);
  };

  getSummary = async (req: IAuthenticatedRequest, res: Response) => {
    const all = getMockBehaviorRecords(req.params.studentId);
    const positive = all.filter((r) => r.severity === "Positive").length;
    const concerns = all.filter((r) => r.severity === "Concern" || r.severity === "Minor").length;
    const tags = [...new Set(all.map((r) => r.tag))];
    ok(res, { total: all.length, positive, concerns, tags, records: all.slice(0, 5) });
  };

  getPositiveRecognitions = async (req: IAuthenticatedRequest, res: Response) => {
    const all = getMockBehaviorRecords(req.params.studentId);
    ok(res, all.filter((r) => r.severity === "Positive"));
  };

  getConcerns = async (req: IAuthenticatedRequest, res: Response) => {
    const all = getMockBehaviorRecords(req.params.studentId);
    ok(res, all.filter((r) => r.severity === "Concern" || r.severity === "Minor"));
  };

  getTrend = async (req: IAuthenticatedRequest, res: Response) => {
    const { tag } = req.query;
    const all = getMockBehaviorRecords(req.params.studentId);
    const filtered = tag ? all.filter((r) => r.tag === tag) : all;
    ok(res, { tag: tag || "All", count: filtered.length, records: filtered });
  };
}

export default new BehaviorController();
