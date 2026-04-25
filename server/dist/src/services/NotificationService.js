"use strict";
// server/src/services/NotificationService.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.NotificationService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
class NotificationService {
    constructor() {
        this.prisma = prisma_1.default;
    }
    async createNotification(payload) {
        try {
            // Save to database
            await this.prisma.notification.create({
                data: {
                    userId: payload.userId,
                    title: payload.title,
                    message: payload.message,
                    type: payload.type,
                    actionUrl: payload.actionUrl,
                    data: payload.data || {},
                    read: false,
                    createdAt: new Date(),
                },
            });
            console.log(`Notification created for user ${payload.userId}`);
        }
        catch (error) {
            console.error("Failed to create notification:", error);
        }
    }
    async getUserNotifications(userId, limit = 20) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
            take: limit,
        });
    }
    async markAsRead(notificationId) {
        await this.prisma.notification.update({
            where: { id: notificationId },
            data: { read: true },
        });
    }
    async markAllAsRead(userId) {
        await this.prisma.notification.updateMany({
            where: { userId, read: false },
            data: { read: true },
        });
    }
    // Trigger notification when student has low marks
    async notifyLowMarks(studentId, subject, score) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: { parents: true },
        });
        if (!student)
            return;
        // Notify parents
        for (const parent of student.parents) {
            await this.createNotification({
                userId: parent.userId,
                title: "Low Score Alert",
                message: `${student.name} scored ${score}% in ${subject}`,
                type: "alert",
                actionUrl: `/parent/reports`,
                data: { studentId, subject, score },
            });
        }
        // Notify student
        await this.createNotification({
            userId: student.userId,
            title: "Knowledge Gap Detected",
            message: `Your ${subject} score (${score}%) suggests you need additional practice`,
            type: "update",
            actionUrl: `/student/resources`,
            data: { subject, score },
        });
    }
    // Trigger notification when student achieves milestone
    async notifyAchievement(studentId, achievementTitle, description) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: { parents: true },
        });
        if (!student)
            return;
        // Notify student
        await this.createNotification({
            userId: student.userId,
            title: "🎉 Achievement Unlocked!",
            message: achievementTitle,
            type: "achievement",
            actionUrl: `/student/progress`,
            data: { achievement: achievementTitle, description },
        });
        // Notify parents
        for (const parent of student.parents) {
            await this.createNotification({
                userId: parent.userId,
                title: "🎉 Your child achieved a milestone!",
                message: `${student.name}: ${achievementTitle}`,
                type: "achievement",
                actionUrl: `/parent`,
                data: { studentId, achievement: achievementTitle },
            });
        }
    }
    // Trigger session reminder 24 hours before
    async notifySessionReminder(counselingSessionId) {
        const session = await this.prisma.counselingSession.findUnique({
            where: { id: counselingSessionId },
            include: { student: true, counselor: true },
        });
        if (!session)
            return;
        // Notify student
        await this.createNotification({
            userId: session.student.userId,
            title: "📅 Session Reminder",
            message: `Your session with ${session.counselor.name} is coming up in 24 hours`,
            type: "reminder",
            actionUrl: `/student/sessions`,
            data: { sessionId: counselingSessionId },
        });
        // Notify parent
        const parent = await this.prisma.parent.findFirst({
            where: { children: { some: { id: session.studentId } } },
        });
        if (parent) {
            await this.createNotification({
                userId: parent.userId,
                title: "📅 Counseling Session Reminder",
                message: `${session.student.name}'s session is in 24 hours`,
                type: "reminder",
                actionUrl: `/parent/counselor`,
                data: { sessionId: counselingSessionId },
            });
        }
    }
    // Trigger weekly report generation
    async notifyWeeklyReport(studentId, reportUrl) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: { parents: true },
        });
        if (!student)
            return;
        // Notify parents
        for (const parent of student.parents) {
            await this.createNotification({
                userId: parent.userId,
                title: "📊 Weekly Report Ready",
                message: `${student.name}'s weekly performance report is available`,
                type: "update",
                actionUrl: reportUrl,
                data: { studentId },
            });
        }
        // Notify students
        await this.createNotification({
            userId: student.userId,
            title: "📊 Your Weekly Report",
            message: "Check your performance summary for this week",
            type: "update",
            actionUrl: reportUrl,
            data: { studentId },
        });
    }
    // Trigger at-risk detection notification
    async notifyAtRiskDetection(studentId, riskLevel) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: { parents: true, school: true },
        });
        if (!student)
            return;
        // Notify school
        const schoolAdmin = await this.prisma.user.findFirst({
            where: { role: "SCHOOL", schoolId: student.schoolId },
        });
        if (schoolAdmin) {
            await this.createNotification({
                userId: schoolAdmin.id,
                title: `⚠️ At-Risk Student Alert`,
                message: `${student.name} (${riskLevel} risk) requires immediate attention`,
                type: "alert",
                actionUrl: `/school/at-risk`,
                data: { studentId, riskLevel },
            });
        }
        // Notify parents
        for (const parent of student.parents) {
            await this.createNotification({
                userId: parent.userId,
                title: "Student Support Needed",
                message: `${student.name} may need additional support. Consider scheduling a counselor session.`,
                type: "alert",
                actionUrl: `/parent/counselor`,
                data: { studentId, riskLevel },
            });
        }
        // Notify counselor if high risk
        if (riskLevel === "high") {
            const counselor = await this.prisma.counselor.findFirst({
                where: { school: { id: student.schoolId } },
            });
            if (counselor) {
                await this.createNotification({
                    userId: counselor.userId,
                    title: "🚨 High-Risk Student Alert",
                    message: `${student.name} flagged as high-risk. Review case immediately.`,
                    type: "alert",
                    actionUrl: `/counselor/students/${studentId}`,
                    data: { studentId, riskLevel },
                });
            }
        }
    }
}
exports.NotificationService = NotificationService;
exports.notificationService = new NotificationService();
//# sourceMappingURL=NotificationService.js.map