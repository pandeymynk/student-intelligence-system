"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuidanceService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const aiClient_1 = __importDefault(require("../utils/aiClient"));
const types_1 = require("../types");
const logger_1 = __importDefault(require("../utils/logger"));
class GuidanceService {
    async generateGuidance(studentId) {
        try {
            // Fetch student with all necessary data
            const student = await prisma_1.default.student.findUnique({
                where: { id: studentId },
                include: {
                    performanceRecords: { orderBy: { examDate: "desc" } },
                    behaviorRecords: { select: { tag: true, severity: true } },
                    skillTests: { select: { score: true } },
                },
            });
            if (!student) {
                throw new types_1.NotFoundError("Student not found");
            }
            // Prepare data for AI analysis
            const marks = student.performanceRecords
                .map((p) => p.percentage)
                .slice(0, 30);
            const avgAttendance = 85; // Simplified - would calculate from actual attendance table
            const behaviorTags = student.behaviorRecords.map((b) => b.tag);
            const skillScores = student.skillTests.map((t) => t.score);
            // Call AI service
            const guidance = await aiClient_1.default.analyzeStudent({
                student_id: studentId,
                marks: marks.length > 0 ? marks : [70], // Fallback
                attendance: avgAttendance,
                behavior_tags: behaviorTags,
                skill_test_scores: skillScores,
            });
            logger_1.default.info(`AI guidance generated for student ${studentId}`);
            // Store guidance log
            const guidanceLog = await prisma_1.default.guidanceLog.create({
                data: {
                    studentId,
                    guidanceType: "Comprehensive Analysis",
                    actionTaken: guidance.next_actions.join("; "),
                    aiReasoning: guidance,
                },
            });
            return {
                ...guidance,
                logId: guidanceLog.id,
            };
        }
        catch (error) {
            logger_1.default.error(`Guidance generation failed for student ${studentId}:`, error);
            throw error;
        }
    }
    async getGuidanceHistory(studentId, limit = 20, offset = 0) {
        const logs = await prisma_1.default.guidanceLog.findMany({
            where: { studentId },
            skip: offset,
            take: limit,
            orderBy: { createdAt: "desc" },
        });
        const total = await prisma_1.default.guidanceLog.count({ where: { studentId } });
        return { logs, total, limit, offset };
    }
    async getLatestGuidance(studentId) {
        const latest = await prisma_1.default.guidanceLog.findFirst({
            where: { studentId },
            orderBy: { createdAt: "desc" },
        });
        if (!latest) {
            throw new types_1.NotFoundError("No guidance found for this student");
        }
        return latest;
    }
    async getNextActions(studentId) {
        try {
            const latest = await this.getLatestGuidance(studentId);
            const reasoning = latest.aiReasoning;
            return reasoning.next_actions || [];
        }
        catch {
            // If no guidance exists, generate it
            const guidance = await this.generateGuidance(studentId);
            return guidance.next_actions;
        }
    }
    async getStrengthsAndWeaknesses(studentId) {
        try {
            const latest = await this.getLatestGuidance(studentId);
            const reasoning = latest.aiReasoning;
            return {
                strengths: reasoning.strengths || [],
                weaknesses: reasoning.weaknesses || [],
                learningStyle: reasoning.learning_style || "Adaptive",
                growthScore: reasoning.growth_score || 70,
            };
        }
        catch {
            // Generate if not available
            const guidance = await this.generateGuidance(studentId);
            return {
                strengths: guidance.strengths,
                weaknesses: guidance.weaknesses,
                learningStyle: guidance.learning_style,
                growthScore: guidance.growth_score,
            };
        }
    }
    async getSuggestedDomains(studentId) {
        try {
            const latest = await this.getLatestGuidance(studentId);
            const reasoning = latest.aiReasoning;
            return reasoning.domains || [];
        }
        catch {
            const guidance = await this.generateGuidance(studentId);
            return guidance.domains;
        }
    }
    async explainInsight(insightKey, context) {
        try {
            const explanation = await aiClient_1.default.explainInsight(insightKey, context);
            return explanation;
        }
        catch (error) {
            logger_1.default.error(`Failed to explain insight ${insightKey}:`, error);
            throw error;
        }
    }
    async createReport(studentId, reportType = "Monthly", isPremium = false) {
        try {
            // Get latest guidance
            const guidance = await this.getLatestGuidance(studentId);
            const reasoning = guidance.aiReasoning;
            // Create report
            const report = await prisma_1.default.report.create({
                data: {
                    studentId,
                    reportType,
                    isPremium,
                    content: reasoning,
                },
            });
            logger_1.default.info(`Report created: ${report.id} for student ${studentId}`);
            return report;
        }
        catch (error) {
            logger_1.default.error(`Failed to create report for student ${studentId}:`, error);
            throw error;
        }
    }
    async getReports(studentId, limit = 10) {
        const reports = await prisma_1.default.report.findMany({
            where: { studentId },
            orderBy: { generatedDate: "desc" },
            take: limit,
        });
        return reports;
    }
    async shouldTriggerIntervention(studentId) {
        try {
            const student = await prisma_1.default.student.findUnique({
                where: { id: studentId },
                include: {
                    performanceRecords: { take: 10, orderBy: { examDate: "desc" } },
                    behaviorRecords: { take: 5, orderBy: { incidentDate: "desc" } },
                },
            });
            if (!student) {
                throw new types_1.NotFoundError("Student not found");
            }
            const reasons = [];
            // Check for marks drop
            if (student.performanceRecords.length >= 2) {
                const recent = student.performanceRecords[0].percentage;
                const previous = student.performanceRecords[1].percentage;
                if (previous - recent > 20) {
                    reasons.push(`Marks dropped ${(previous - recent).toFixed(1)}% from last exam`);
                }
            }
            // Check for behavioral incidents
            const incidents = student.behaviorRecords.filter((b) => b.severity === "Incident");
            if (incidents.length > 2) {
                reasons.push(`${incidents.length} behavioral incidents in recent months`);
            }
            // Check for consistent low performance
            const avgMarks = student.performanceRecords.length > 0
                ? student.performanceRecords.reduce((sum, r) => sum + r.percentage, 0) / student.performanceRecords.length
                : 0;
            if (avgMarks < 50) {
                reasons.push(`Average marks (${avgMarks.toFixed(0)}%) below expected threshold`);
            }
            return {
                shouldIntervene: reasons.length > 0,
                reasons,
            };
        }
        catch (error) {
            logger_1.default.error(`Intervention check failed for student ${studentId}:`, error);
            throw error;
        }
    }
}
exports.GuidanceService = GuidanceService;
exports.default = new GuidanceService();
//# sourceMappingURL=guidanceService.js.map