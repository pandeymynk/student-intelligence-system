"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillTestController = void 0;
const skillTestService_1 = __importDefault(require("../services/skillTestService"));
class SkillTestController {
    constructor() {
        this.record = async (req, res) => {
            try {
                const { studentId, skillName, category = "General", score, testDate, } = req.body;
                if (!studentId || !skillName || score === undefined) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "studentId, skillName, and score are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const test = await skillTestService_1.default.record(studentId, skillName, category, score, testDate ? new Date(testDate) : new Date());
                const response = {
                    success: true,
                    statusCode: 201,
                    data: test,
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
                const { limit = "20", offset = "0" } = req.query;
                const result = await skillTestService_1.default.getHistory(req.params.studentId, parseInt(limit), parseInt(offset));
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
        this.getBySkill = async (req, res) => {
            try {
                const { skill } = req.query;
                const tests = await skillTestService_1.default.getBySkill(req.params.studentId, skill);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: tests,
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
        this.getByCategory = async (req, res) => {
            try {
                const { category } = req.query;
                const tests = await skillTestService_1.default.getByCategory(req.params.studentId, category);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: tests,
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
                const profile = await skillTestService_1.default.getSkillProfile(req.params.studentId);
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
        this.getMonthlyProgress = async (req, res) => {
            try {
                const progress = await skillTestService_1.default.getMonthlyProgress(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: progress,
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
exports.SkillTestController = SkillTestController;
exports.default = new SkillTestController();
//# sourceMappingURL=skillTestController.js.map