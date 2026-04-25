interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    attachments?: Array<{
        filename: string;
        content: string;
    }>;
}
export declare class EmailService {
    private transporter;
    constructor();
    private renderTemplate;
    sendWelcomeEmail(email: string, name: string): Promise<void>;
    sendLowScoreAlert(parentEmail: string, studentName: string, subject: string, score: number): Promise<void>;
    sendAchievementNotification(parentEmail: string, studentName: string, achievement: string): Promise<void>;
    sendSessionReminder(email: string, name: string, counselorName: string, sessionTime: string): Promise<void>;
    sendWeeklyReport(parentEmail: string, studentName: string, weeklyScore: number, strongSubjects: string, areasToImprove: string): Promise<void>;
    sendGuidanceGenerated(studentEmail: string, studentName: string, guidanceSummary: string): Promise<void>;
    send(options: EmailOptions): Promise<void>;
}
export declare const emailService: EmailService;
export {};
//# sourceMappingURL=EmailService.d.ts.map