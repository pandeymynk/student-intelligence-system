"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformanceService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const types_1 = require("../types");
const logger_1 = __importDefault(require("../utils/logger"));
class PerformanceService {
    async record(studentId, schoolId, subject, marks, totalMarks = 100, examType = "Unit Test", examDate) {
        // Validate marks
        if (marks < 0 || marks > totalMarks) {
            throw new types_1.ValidationError(`Marks must be between 0 and ${totalMarks}`);
        }
        const percentage = (marks / totalMarks) * 100;
        const record = await prisma_1.default.performanceRecord.create({
            data: {
                studentId,
                schoolId,
                subject,
                marks,
                totalMarks,
                percentage,
                examType,
                examDate,
            },
        });
        logger_1.default.info(`Performance record created: ${studentId} - ${subject} - ${marks}/${totalMarks}`);
        return record;
    }
    async getHistory(studentId, limit = 50, offset = 0) {
        const records = await prisma_1.default.performanceRecord.findMany({
            where: { studentId },
            skip: offset,
            take: limit,
            orderBy: { examDate: "desc" },
        });
        const total = await prisma_1.default.performanceRecord.count({
            where: { studentId },
        });
        return { records, total, limit, offset };
    }
    async getBySubject(studentId, subject) {
        const records = await prisma_1.default.performanceRecord.findMany({
            where: { studentId, subject },
            orderBy: { examDate: "desc" },
        });
        if (records.length === 0) {
            throw new types_1.NotFoundError(`No records found for subject ${subject}`);
        }
        return records;
    }
    async getSubjectTrend(studentId, subject) {
        const records = await prisma_1.default.performanceRecord.findMany({
            where: { studentId, subject },
            orderBy: { examDate: "asc" },
            select: { percentage: true, examDate: true },
        });
        const trend = {
            subject,
            recordCount: records.length,
            latest: records.length > 0 ? records[records.length - 1].percentage : null,
            average: records.length > 0
                ? (records.reduce((sum, r) => sum + r.percentage, 0) / records.length).toFixed(2)
                : null,
            trend: "stable",
            history: records,
        };
        if (records.length >= 2) {
            const first = records[0].percentage;
            const last = records[records.length - 1].percentage;
            if (last > first + 10) {
                trend.trend = "improving";
            }
            else if (last < first - 10) {
                trend.trend = "declining";
            }
        }
        return trend;
    }
    async bulkImportCSV(schoolId, csvContent) {
        const results = {
            created: 0,
            failed: 0,
            errors: [],
        };
        const lines = csvContent.split("\n").filter((line) => line.trim());
        for (let i = 1; i < lines.length; i++) {
            // Skip header
            try {
                // Expected CSV format: email,subject,marks,totalMarks,examType,examDate
                const [email, subject, marks, totalMarks, examType, examDate] = lines[i].split(",");
                if (!email || !subject || !marks) {
                    results.errors.push(`Line ${i + 1}: Missing required fields`);
                    results.failed++;
                    continue;
                }
                // Find student by email
                const user = await prisma_1.default.user.findUnique({
                    where: { email: email.trim() },
                });
                if (!user) {
                    results.errors.push(`Line ${i + 1}: Student email not found`);
                    results.failed++;
                    continue;
                }
                const student = await prisma_1.default.student.findUnique({
                    where: { userId: user.id },
                });
                if (!student || student.schoolId !== schoolId) {
                    results.errors.push(`Line ${i + 1}: Student not in this school`);
                    results.failed++;
                    continue;
                }
                // Create record
                await this.record(student.id, schoolId, subject.trim(), parseFloat(marks), parseFloat(totalMarks) || 100, examType?.trim() || "Unit Test", new Date(examDate?.trim() || new Date()));
                results.created++;
            }
            catch (error) {
                results.errors.push(`Line ${i + 1}: ${error.message}`);
                results.failed++;
            }
        }
        logger_1.default.info(`Bulk marks import for school ${schoolId}: ${results.created} created, ${results.failed} failed`);
        return results;
    }
    async getComparisonStats(schoolId, subject) {
        const where = { schoolId };
        if (subject)
            where.subject = subject;
        const records = await prisma_1.default.performanceRecord.findMany({
            where,
            select: { percentage: true, subject: true },
        });
        const stats = records.reduce((acc, record) => {
            if (!acc[record.subject]) {
                acc[record.subject] = {
                    scores: [],
                    count: 0,
                    avg: 0,
                    min: 100,
                    max: 0,
                };
            }
            acc[record.subject].scores.push(record.percentage);
            acc[record.subject].count++;
            acc[record.subject].avg += record.percentage;
            acc[record.subject].min = Math.min(acc[record.subject].min, record.percentage);
            acc[record.subject].max = Math.max(acc[record.subject].max, record.percentage);
            return acc;
        }, {});
        // Finalize averages
        Object.keys(stats).forEach((s) => {
            stats[s].avg = parseFloat((stats[s].avg / stats[s].count).toFixed(2));
            delete stats[s].scores;
        });
        return stats;
    }
}
exports.PerformanceService = PerformanceService;
exports.default = new PerformanceService();
//# sourceMappingURL=performanceService.js.map