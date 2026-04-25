import { Response } from "express";
import { IAuthenticatedRequest, IApiResponse } from "../types";
import {
  MOCK_STUDENTS,
  getMockStudentProfile,
} from "../utils/mockData";

const ok = (res: Response, data: any, status = 200): void => {
  const r: IApiResponse = { success: true, statusCode: status, data, timestamp: new Date().toISOString() };
  res.status(status).json(r);
};
const fail = (res: Response, msg: string, status = 500): void => {
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });
};

export class StudentController {
  create = async (req: IAuthenticatedRequest, res: Response) => {
    const { schoolId, grade, stream, rollNumber } = req.body;
    if (!schoolId || !grade || !stream) return fail(res, "schoolId, grade, and stream are required", 400);
    const student = {
      id: `student_${Date.now()}`, userId: req.user!.id, email: req.user!.email || "",
      firstName: req.user!.firstName || "New", lastName: req.user!.lastName || "Student",
      grade, stream, rollNumber: rollNumber || `R${Date.now()}`, schoolId,
      avatar: null, createdAt: new Date().toISOString(),
    };
    ok(res, student, 201);
  };

  getById = async (req: IAuthenticatedRequest, res: Response) => {
    const student = MOCK_STUDENTS.find((s) => s.id === req.params.id) || getMockStudentProfile(req.params.id);
    ok(res, student);
  };

  getBySchool = async (req: IAuthenticatedRequest, res: Response) => {
    const { limit = "100", offset = "0" } = req.query;
    const all = MOCK_STUDENTS.filter((s) => s.schoolId === req.params.schoolId);
    const page = all.slice(parseInt(offset as string), parseInt(offset as string) + parseInt(limit as string));
    ok(res, { students: page, total: all.length, limit: parseInt(limit as string), offset: parseInt(offset as string) });
  };

  getProfile = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, getMockStudentProfile(req.params.id));
  };

  bulkCreate = async (req: IAuthenticatedRequest, res: Response) => {
    const { schoolId, students } = req.body;
    if (!schoolId || !Array.isArray(students) || students.length === 0)
      return fail(res, "schoolId and students array are required", 400);
    const created = students.map((s: any, i: number) => ({ ...s, id: `student_bulk_${Date.now()}_${i}`, schoolId, createdAt: new Date().toISOString() }));
    ok(res, { created: created.length, students: created });
  };

  update = async (req: IAuthenticatedRequest, res: Response) => {
    const base = MOCK_STUDENTS.find((s) => s.id === req.params.id) || { id: req.params.id };
    ok(res, { ...base, ...req.body, updatedAt: new Date().toISOString() });
  };

  delete = async (req: IAuthenticatedRequest, res: Response) => {
    ok(res, { message: "Student deleted successfully", studentId: req.params.id });
  };
}

export default new StudentController();
