"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformanceController = void 0;
const performanceService_1 = __importDefault(require("../services/performanceService"));
class PerformanceController {
    constructor() {
        this.record = async (req, res) => {
            try {
                const { studentId, schoolId, subject, marks, totalMarks = 100, examType = "Unit Test", examDate, } = req.body;
                if (!studentId ||
                    !schoolId ||
                    !subject ||
                    marks === undefined ||
                    !examDate) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "studentId, schoolId, subject, marks, and examDate are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const record = await performanceService_1.default.record(studentId, schoolId, subject, marks, totalMarks, examType, new Date(examDate));
                const response = {
                    success: true,
                    statusCode: 201,
                    data: record,
                    timestamp: new Date().toISOString(),
                };
                res.status(201).json(response);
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
        this.getHistory = async (req, res) => {
            try {
                const { limit = "50", offset = "0" } = req.query;
                const result = await performanceService_1.default.getHistory(req.params.studentId, parseInt(limit), parseInt(offset));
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
        this.getBySubject = async (req, res) => {
            try {
                const { subject } = req.query;
                const records = await performanceService_1.default.getBySubject(req.params.studentId, subject);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: records,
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
        this.getSubjectTrend = async (req, res) => {
            try {
                const { subject } = req.query;
                const trend = await performanceService_1.default.getSubjectTrend(req.params.studentId, subject);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: trend,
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
        this.bulkImport = async (req, res) => {
            try {
                const { schoolId, csvContent } = req.body;
                if (!schoolId || !csvContent) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "schoolId and csvContent are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const result = await performanceService_1.default.bulkImportCSV(schoolId, csvContent);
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
        this.getComparison = async (req, res) => {
            try {
                const { subject } = req.query;
                const stats = await performanceService_1.default.getComparisonStats(req.params.schoolId, subject);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: stats,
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
exports.PerformanceController = PerformanceController;
exports.default = new PerformanceController();
//# sourceMappingURL=performanceController.js.map