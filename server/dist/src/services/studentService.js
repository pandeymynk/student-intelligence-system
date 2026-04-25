"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const types_1 = require("../types");
const logger_1 = __importDefault(require("../utils/logger"));
class StudentService {
    async create(schoolId, userId, grade, stream, parentId, rollNumber) {
        // Validate student doesn't already exist for this user
        const existingStudent = await prisma_1.default.student.findUnique({
            where: { userId },
        });
        if (existingStudent) {
            throw new types_1.ValidationError("User already enrolled as a student");
        }
        const student = await prisma_1.default.student.create({
            data: {
                userId,
                schoolId,
                grade,
                stream,
                parentId,
                rollNumber,
            },
            include: {
                user: { select: { id: true, email: true, phone: true, role: true } },
                school: { select: { id: true, name: true, city: true } },
            },
        });
        logger_1.default.info(`Student created: ${student.id}`);
        return student;
    }
    async getById(studentId) {
        const student = await prisma_1.default.student.findUnique({
            where: { id: studentId },
            include: {
                user: { select: { id: true, email: true, phone: true } },
                school: { select: { id: true, name: true, city: true } },
                parent: { select: { firstName: true, lastName: true, phone: true } },
                performanceRecords: {
                    take: 30,
                    orderBy: { examDate: "desc" },
                    select: {
                        id: true,
                        subject: true,
                        marks: true,
                        percentage: true,
                        examType: true,
                        examDate: true,
                    },
                },
                behaviorRecords: {
                    take: 10,
                    orderBy: { incidentDate: "desc" },
                },
                skillTests: {
                    take: 5,
                    orderBy: { testDate: "desc" },
                },
                guidanceLogs: {
                    take: 5,
                    orderBy: { createdAt: "desc" },
                },
            },
        });
        if (!student) {
            throw new types_1.NotFoundError("Student not found");
        }
        return student;
    }
    async getBySchool(schoolId, limit = 100, offset = 0) {
        const students = await prisma_1.default.student.findMany({
            where: { schoolId },
            include: {
                user: { select: { email: true, phone: true } },
                performanceRecords: { take: 5, orderBy: { examDate: "desc" } },
            },
            skip: offset,
            take: limit,
            orderBy: { createdAt: "desc" },
        });
        const total = await prisma_1.default.student.count({ where: { schoolId } });
        return { students, total, limit, offset };
    }
    async bulkCreate(schoolId, students) {
        const results = {
            created: 0,
            failed: 0,
            errors: [],
        };
        for (const studentData of students) {
            try {
                // Check if user exists
                let user = await prisma_1.default.user.findUnique({
                    where: { email: studentData.email },
                });
                // Create user if doesn't exist
                if (!user) {
                    user = await prisma_1.default.user.create({
                        data: {
                            email: studentData.email,
                            passwordHash: "temporary", // Will be set on first login
                            role: "STUDENT",
                        },
                    });
                }
                // Find or create parent
                let parentId;
                if (studentData.parentEmail) {
                    let parent = await prisma_1.default.user.findUnique({
                        where: { email: studentData.parentEmail },
                    });
                    if (!parent) {
                        parent = await prisma_1.default.user.create({
                            data: {
                                email: studentData.parentEmail,
                                passwordHash: "temporary",
                                role: "PARENT",
                            },
                        });
                    }
                    const parentRec = await prisma_1.default.parent.findFirst({
                        where: { userId: parent.id },
                    });
                    parentId = parentRec?.id;
                }
                // Create student
                await prisma_1.default.student.create({
                    data: {
                        userId: user.id,
                        schoolId,
                        grade: studentData.grade,
                        stream: studentData.stream,
                        rollNumber: studentData.rollNumber,
                        parentId,
                    },
                });
                results.created++;
            }
            catch (error) {
                results.failed++;
                results.errors.push(`${studentData.email}: ${error.message}`);
            }
        }
        logger_1.default.info(`Bulk student creation: ${results.created} created, ${results.failed} failed`);
        return results;
    }
    async update(studentId, data) {
        const updated = await prisma_1.default.student.update({
            where: { id: studentId },
            data,
            include: { user: { select: { email: true } } },
        });
        logger_1.default.info(`Student updated: ${studentId}`);
        return updated;
    }
    async delete(studentId) {
        const student = await prisma_1.default.student.delete({
            where: { id: studentId },
        });
        logger_1.default.info(`Student deleted: ${studentId}`);
        return student;
    }
    async getStudentProfile(studentId) {
        const student = await this.getById(studentId);
        // Calculate summary statistics
        const averageMarks = student.performanceRecords.length > 0
            ? (student.performanceRecords.reduce((sum, r) => sum + r.percentage, 0) / student.performanceRecords.length).toFixed(2)
            : 0;
        const subjectAverages = {};
        student.performanceRecords.forEach((record) => {
            if (!subjectAverages[record.subject]) {
                subjectAverages[record.subject] = [];
            }
            subjectAverages[record.subject].push(record.percentage);
        });
        const subjectSummary = Object.entries(subjectAverages).map(([subject, marks]) => ({
            subject,
            average: (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(2),
            latest: marks[0],
            trend: marks.length > 1
                ? marks[0] - marks[marks.length - 1] > 0
                    ? "up"
                    : "down"
                : "stable",
        }));
        return {
            ...student,
            summary: {
                averageMarks,
                subjectCount: Object.keys(subjectAverages).length,
                recentMarksCount: student.performanceRecords.length,
                subjectSummary,
            },
        };
    }
}
exports.StudentService = StudentService;
exports.default = new StudentService();
//# sourceMappingURL=studentService.js.map