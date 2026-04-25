"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentController = void 0;
const studentService_1 = __importDefault(require("../services/studentService"));
const logger_1 = __importDefault(require("../utils/logger"));
class StudentController {
    constructor() {
        this.create = async (req, res) => {
            try {
                const { schoolId, grade, stream, parentId, rollNumber } = req.body;
                if (!schoolId || !grade || !stream) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "schoolId, grade, and stream are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const student = await studentService_1.default.create(schoolId, req.user.id, grade, stream, parentId, rollNumber);
                const response = {
                    success: true,
                    statusCode: 201,
                    data: student,
                    timestamp: new Date().toISOString(),
                };
                res.status(201).json(response);
            }
            catch (error) {
                logger_1.default.error("Student creation error:", error);
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    details: error.details,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.getById = async (req, res) => {
            try {
                const student = await studentService_1.default.getById(req.params.id);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: student,
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.getBySchool = async (req, res) => {
            try {
                const { limit = "100", offset = "0" } = req.query;
                const result = await studentService_1.default.getBySchool(req.params.schoolId, parseInt(limit), parseInt(offset));
                const response = {
                    success: true,
                    statusCode: 200,
                    data: result,
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.getProfile = async (req, res) => {
            try {
                const profile = await studentService_1.default.getStudentProfile(req.params.id);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: profile,
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.bulkCreate = async (req, res) => {
            try {
                const { schoolId, students } = req.body;
                if (!schoolId || !Array.isArray(students) || students.length === 0) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "schoolId and students array are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const result = await studentService_1.default.bulkCreate(schoolId, students);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: result,
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.update = async (req, res) => {
            try {
                const { grade, stream, parentId } = req.body;
                const updated = await studentService_1.default.update(req.params.id, {
                    grade,
                    stream,
                    parentId,
                });
                const response = {
                    success: true,
                    statusCode: 200,
                    data: updated,
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
        this.delete = async (req, res) => {
            try {
                const deleted = await studentService_1.default.delete(req.params.id);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: {
                        message: "Student deleted successfully",
                        studentId: deleted.id,
                    },
                    timestamp: new Date().toISOString(),
                };
                res.status(200).json(response);
            }
            catch (error) {
                res.status(error.statusCode || 500).json({
                    success: false,
                    statusCode: error.statusCode || 500,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                });
            }
        };
    }
}
exports.StudentController = StudentController;
exports.default = new StudentController();
//# sourceMappingURL=studentController.js.map