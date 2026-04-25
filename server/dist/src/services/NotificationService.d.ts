interface NotificationPayload {
    userId: string;
    title: string;
    message: string;
    type: "alert" | "achievement" | "reminder" | "update";
    actionUrl?: string;
    data?: Record<string, any>;
}
export declare class NotificationService {
    private prisma;
    createNotification(payload: NotificationPayload): Promise<void>;
    getUserNotifications(userId: string, limit?: number): Promise<any[]>;
    markAsRead(notificationId: string): Promise<void>;
    markAllAsRead(userId: string): Promise<void>;
    notifyLowMarks(studentId: string, subject: string, score: number): Promise<void>;
    notifyAchievement(studentId: string, achievementTitle: string, description: string): Promise<void>;
    notifySessionReminder(counselingSessionId: string): Promise<void>;
    notifyWeeklyReport(studentId: string, reportUrl: string): Promise<void>;
    notifyAtRiskDetection(studentId: string, riskLevel: string): Promise<void>;
}
export declare const notificationService: NotificationService;
export {};
//# sourceMappingURL=NotificationService.d.ts.map