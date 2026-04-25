"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorController = void 0;
const behaviorService_1 = __importDefault(require("../services/behaviorService"));
class BehaviorController {
    constructor() {
        this.record = async (req, res) => {
            try {
                const { studentId, tag, severity = "Normal", description, incidentDate, } = req.body;
                if (!studentId || !tag) {
                    return res.status(400).json({
                        success: false,
                        statusCode: 400,
                        error: "studentId and tag are required",
                        timestamp: new Date().toISOString(),
                    });
                }
                const record = await behaviorService_1.default.record(studentId, tag, severity, description, incidentDate ? new Date(incidentDate) : new Date());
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
                const { limit = "20", offset = "0" } = req.query;
                const result = await behaviorService_1.default.getHistory(req.params.studentId, parseInt(limit), parseInt(offset));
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
        this.getByTag = async (req, res) => {
            try {
                const { tag } = req.query;
                const records = await behaviorService_1.default.getByTag(req.params.studentId, tag);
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
        this.getSummary = async (req, res) => {
            try {
                const summary = await behaviorService_1.default.getBehaviorSummary(req.params.studentId);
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
        this.getPositiveRecognitions = async (req, res) => {
            try {
                const recognitions = await behaviorService_1.default.getPositiveRecognitions(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: recognitions,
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
        this.getConcerns = async (req, res) => {
            try {
                const concerns = await behaviorService_1.default.getConcerns(req.params.studentId);
                const response = {
                    success: true,
                    statusCode: 200,
                    data: concerns,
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
        this.getTrend = async (req, res) => {
            try {
                const { tag, days = "30" } = req.query;
                const trend = await behaviorService_1.default.getTrendByTag(req.params.studentId, tag, parseInt(days));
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
    }
}
exports.BehaviorController = BehaviorController;
exports.default = new BehaviorController();
//# sourceMappingURL=behaviorController.js.map