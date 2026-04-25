"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuidanceController = void 0;
const guidanceService_1 = __importDefault(require("../services/guidanceService"));
class GuidanceController {
    constructor() {
        this.generate = async (req, res) => {
            try {
                const { studentId } = req.body;
                if (!studentId) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "studentId is required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const guidance = await guidanceService_1.default.generateGuidance(studentId);
                const response = {
                    success: true,
                    statusCode: 201,
                    data: guidance,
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
                const result = await guidanceService_1.default.getGuidanceHistory(req.params.studentId, parseInt(limit), parseInt(offset));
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
        this.getLatest = async (req, res) => {
            try {
                const latest = await guidanceService_1.default.getLatestGuidance(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: latest,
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
        this.getNextActions = async (req, res) => {
            try {
                const actions = await guidanceService_1.default.getNextActions(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: { nextActions: actions },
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
        this.getStrengthsAndWeaknesses = async (req, res) => {
            try {
                const data = await guidanceService_1.default.getStrengthsAndWeaknesses(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data,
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
        this.getDomains = async (req, res) => {
            try {
                const domains = await guidanceService_1.default.getSuggestedDomains(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: { suggestedDomains: domains },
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
        this.explain = async (req, res) => {
            try {
                const { insightKey, context } = req.body;
                if (!insightKey || !context) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "insightKey and context are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const explanation = await guidanceService_1.default.explainInsight(insightKey, context);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: { explanation },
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
        this.createReport = async (req, res) => {
            try {
                const { studentId, reportType = "Monthly", isPremium = false } = req.body;
                if (!studentId) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "studentId is required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const report = await guidanceService_1.default.createReport(studentId, reportType, isPremium);
                const response = {
                    success: true,
                    statusCode: 201,
                    data: report,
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
        this.getReports = async (req, res) => {
            try {
                const { limit = "10" } = req.query;
                const reports = await guidanceService_1.default.getReports(req.params.studentId, parseInt(limit));
                const response = {
                    success: true,
                    statusCode: 200,
                    data: { reports, count: reports.length },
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
        this.checkIntervention = async (req, res) => {
            try {
                const result = await guidanceService_1.default.shouldTriggerIntervention(req.params.studentId);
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
    }
}
exports.GuidanceController = GuidanceController;
exports.default = new GuidanceController();
//# sourceMappingURL=guidanceController.js.map