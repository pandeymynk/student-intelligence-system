"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchoolService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const types_1 = require("../types");
const logger_1 = __importDefault(require("../utils/logger"));
class SchoolService {
    async create(adminId, name, location, city, state, pincode) {
        // Check admin exists with SCHOOL role
        const admin = await prisma_1.default.user.findUnique({ where: { id: adminId } });
        if (!admin || admin.role !== "SCHOOL") {
            throw new types_1.ValidationError("Invalid school admin");
        }
        const school = await prisma_1.default.school.create({
            data: {
                adminId,
                name,
                location,
                city,
                state,
                pincode,
            },
        });
        logger_1.default.info(`School created: ${school.id} (${name})`);
        return school;
    }
    async getById(schoolId) {
        const school = await prisma_1.default.school.findUnique({
            where: { id: schoolId },
            include: {
                admin: { select: { email: true } },
                _count: {
                    select: { students: true, teachers: true, performanceRecords: true },
                },
            },
        });
        if (!school) {
            throw new types_1.NotFoundError("School not found");
        }
        return school;
    }
    async update(schoolId, data) {
        const updated = await prisma_1.default.school.update({
            where: { id: schoolId },
            data,
        });
        logger_1.default.info(`School updated: ${schoolId}`);
        return updated;
    }
    async getAtRiskStudents(schoolId) {
        // Get students with marks drop >20% or attendance concern
        const students = await prisma_1.default.student.findMany({
            where: { schoolId },
            include: {
                user: { select: { email: true } },
                performanceRecords: { take: 10, orderBy: { examDate: "desc" } },
                behaviorRecords: { take: 5, orderBy: { incidentDate: "desc" } },
            },
        });
        const atRisk = students
            .map((student) => {
            const marks = student.performanceRecords.map((r) => r.percentage);
            let riskLevel = "safe";
            let reason = "";
            // Check for marks drop
            if (marks.length >= 2) {
                const recentAvg = marks.slice(0, 3).reduce((a, b) => a + b, 0) /
                    Math.min(3, marks.length);
                const olderAvg = marks.slice(3).reduce((a, b) => a + b, 0) /
                    Math.max(1, marks.length - 3);
                const drop = olderAvg - recentAvg;
                if (drop > 20) {
                    riskLevel = "high";
                    reason = `Marks dropped ${drop.toFixed(1)}%`;
                }
                else if (drop > 10) {
                    riskLevel = "medium";
                    reason = `Marks dropped ${drop.toFixed(1)}%`;
                }
            }
            // Check for behavioral issues
            const incidents = student.behaviorRecords.filter((b) => b.severity !== "Positive");
            if (incidents.length > 2) {
                riskLevel = "high";
                reason = `${incidents.length} behavioral concerns`;
            }
            return {
                studentId: student.id,
                email: student.user.email,
                grade: student.grade,
                riskLevel,
                reason,
                recentAverage: marks.length > 0 ? marks[0] : null,
            };
        })
            .filter((s) => s.riskLevel !== "safe")
            .sort((a, b) => (a.riskLevel === "high" ? -1 : 1));
        return atRisk;
    }
    async getClassPerformanceSummary(schoolId, grade) {
        const filter = { schoolId };
        if (grade)
            filter.grade = grade;
        const students = await prisma_1.default.student.findMany({
            where: filter,
            include: {
                performanceRecords: { take: 5, orderBy: { examDate: "desc" } },
            },
        });
        const summary = {
            totalStudents: students.length,
            byGrade: {},
            subjectPerformance: {},
        };
        students.forEach((student) => {
            if (!summary.byGrade[student.grade]) {
                summary.byGrade[student.grade] = {
                    count: 0,
                    avgMarks: 0,
                    totalMarks: 0,
                    subjects: new Set(),
                };
            }
            const g = summary.byGrade[student.grade];
            g.count++;
            student.performanceRecords.forEach((record) => {
                g.totalMarks += record.percentage;
                g.subjects.add(record.subject);
                if (!summary.subjectPerformance[record.subject]) {
                    summary.subjectPerformance[record.subject] = { avg: 0, count: 0 };
                }
                summary.subjectPerformance[record.subject].avg += record.percentage;
                summary.subjectPerformance[record.subject].count++;
            });
        });
        // Calculate averages
        Object.keys(summary.byGrade).forEach((g) => {
            const grade = summary.byGrade[g];
            if (grade.count > 0) {
                grade.avgMarks = (grade.totalMarks / (grade.count * 5)).toFixed(2); // assume 5 records per student
            }
            delete grade.totalMarks;
            grade.subjects = Array.from(grade.subjects);
        });
        Object.keys(summary.subjectPerformance).forEach((s) => {
            const sub = summary.subjectPerformance[s];
            sub.avg = parseFloat((parseFloat(sub.avg) / sub.count).toFixed(2));
        });
        return summary;
    }
    async getWeeklyReport(schoolId) {
        const school = await this.getById(schoolId);
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const stats = {
            school: school.name,
            weekOf: weekStart.toISOString().split("T")[0],
            newMarksRecorded: await prisma_1.default.performanceRecord.count({
                where: {
                    schoolId,
                    examDate: { gte: weekStart },
                },
            }),
            newIncidents: await prisma_1.default.behaviorRecord.count({
                where: {
                    schoolId: school.id,
                    incidentDate: { gte: weekStart },
                },
            }),
            atRiskCount: (await this.getAtRiskStudents(schoolId)).length,
            classPerformance: await this.getClassPerformanceSummary(schoolId),
        };
        return stats;
    }
}
exports.SchoolService = SchoolService;
exports.default = new SchoolService();
//# sourceMappingURL=schoolService.js.map