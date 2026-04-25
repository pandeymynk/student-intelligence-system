"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchoolController = void 0;
const schoolService_1 = __importDefault(require("../services/schoolService"));
class SchoolController {
    constructor() {
        this.create = async (req, res) => {
            try {
                const { name, location, city, state, pincode } = req.body;
                if (!name || !location || !city || !state) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "name, location, city, and state are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const school = await schoolService_1.default.create(req.user.id, name, location, city, state, pincode);
                const response = {
                    success: true,
                    statusCode: 201,
                    data: school,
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
        this.getById = async (req, res) => {
            try {
                const school = await schoolService_1.default.getById(req.params.id);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: school,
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
                const { name, location, city, state } = req.body;
                const updated = await schoolService_1.default.update(req.params.id, {
                    name,
                    location,
                    city,
                    state,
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
        // Dashboard endpoints
        this.getAtRiskStudents = async (req, res) => {
            try {
                const atRisk = await schoolService_1.default.getAtRiskStudents(req.params.schoolId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: { atRiskStudents: atRisk, count: atRisk.length },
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
        this.getClassPerformance = async (req, res) => {
            try {
                const { grade } = req.query;
                const summary = await schoolService_1.default.getClassPerformanceSummary(req.params.schoolId, grade);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: summary,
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
        this.getWeeklyReport = async (req, res) => {
            try {
                const report = await schoolService_1.default.getWeeklyReport(req.params.schoolId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: report,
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
        this.getDashboard = async (req, res) => {
            try {
                const [school, atRisk, performance] = await Promise.all([
                    schoolService_1.default.getById(req.params.schoolId),
                    schoolService_1.default.getAtRiskStudents(req.params.schoolId),
                    schoolService_1.default.getClassPerformanceSummary(req.params.schoolId),
                ]);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: {
                        school,
                        dashboard: {
                            at_risk_count: atRisk.length,
                            at_risk_students: atRisk.slice(0, 5),
                            class_performance: performance,
                            total_students: school._count?.students || 0,
                        },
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
exports.SchoolController = SchoolController;
exports.default = new SchoolController();
//# sourceMappingURL=schoolController.js.map