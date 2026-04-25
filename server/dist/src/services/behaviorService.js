"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BehaviorService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const logger_1 = __importDefault(require("../utils/logger"));
class BehaviorService {
    async record(studentId, tag, severity = "Normal", description, incidentDate = new Date()) {
        const record = await prisma_1.default.behaviorRecord.create({
            data: {
                studentId,
                tag,
                severity,
                description: description || `${severity} behavior: ${tag}`,
                incidentDate,
            },
        });
        logger_1.default.info(`Behavior record created: ${studentId} - ${tag} - ${severity}`);
        return record;
    }
    async getHistory(studentId, limit = 20, offset = 0) {
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: { studentId },
            skip: offset,
            take: limit,
            orderBy: { incidentDate: "desc" },
        });
        const total = await prisma_1.default.behaviorRecord.count({ where: { studentId } });
        return { records, total, limit, offset };
    }
    async getByTag(studentId, tag) {
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: { studentId, tag },
            orderBy: { incidentDate: "desc" },
        });
        return records;
    }
    async getBehaviorSummary(studentId) {
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: { studentId },
            select: { tag: true, severity: true },
        });
        const summary = {
            totalRecords: records.length,
            byTag: {},
            bySeverity: {
                Positive: 0,
                Normal: 0,
                Warning: 0,
                Incident: 0,
            },
            riskScore: 0,
        };
        records.forEach((record) => {
            // By severity
            summary.bySeverity[record.severity]++;
            // By tag
            if (!summary.byTag[record.tag]) {
                summary.byTag[record.tag] = {
                    count: 0,
                    positive: 0,
                    warning: 0,
                    incident: 0,
                };
            }
            summary.byTag[record.tag].count++;
            if (record.severity === "Positive") {
                summary.byTag[record.tag].positive++;
            }
            else if (record.severity === "Warning") {
                summary.byTag[record.tag].warning++;
            }
            else if (record.severity === "Incident") {
                summary.byTag[record.tag].incident++;
            }
        });
        // Calculate risk score (0-100)
        // Incident = 10 points, Warning = 3 points, Positive = -1 point
        summary.riskScore = Math.max(0, Math.min(100, summary.bySeverity.Incident * 10 +
            summary.bySeverity.Warning * 3 -
            summary.bySeverity.Positive));
        return summary;
    }
    async getPositiveRecognitions(studentId) {
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: { studentId, severity: "Positive" },
            orderBy: { incidentDate: "desc" },
            take: 10,
        });
        return records;
    }
    async getConcerns(studentId) {
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: {
                studentId,
                severity: { in: ["Warning", "Incident"] },
            },
            orderBy: { incidentDate: "desc" },
            take: 10,
        });
        return records;
    }
    async getTrendByTag(studentId, tag, days = 30) {
        const sinceDate = new Date();
        sinceDate.setDate(sinceDate.getDate() - days);
        const records = await prisma_1.default.behaviorRecord.findMany({
            where: {
                studentId,
                tag,
                incidentDate: { gte: sinceDate },
            },
            orderBy: { incidentDate: "asc" },
            select: { severity: true, incidentDate: true },
        });
        const trend = {
            tag,
            period: `last ${days} days`,
            recordCount: records.length,
            severity: {
                Positive: 0,
                Normal: 0,
                Warning: 0,
                Incident: 0,
            },
            recentTrend: "stable",
            history: records,
        };
        records.forEach((r) => {
            trend.severity[r.severity]++;
        });
        // Determine trend direction (recent vs older half)
        if (records.length >= 2) {
            const mid = Math.floor(records.length / 2);
            const recentIncidents = records
                .slice(mid)
                .filter((r) => r.severity === "Incident").length;
            const olderIncidents = records
                .slice(0, mid)
                .filter((r) => r.severity === "Incident").length;
            if (recentIncidents > olderIncidents) {
                trend.recentTrend = "deteriorating";
            }
            else if (recentIncidents < olderIncidents) {
                trend.recentTrend = "improving";
            }
        }
        return trend;
    }
}
exports.BehaviorService = BehaviorService;
exports.default = new BehaviorService();
//# sourceMappingURL=behaviorService.js.map