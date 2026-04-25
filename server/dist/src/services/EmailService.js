"use strict";
// server/src/services/EmailService.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = exports.EmailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class EmailService {
    constructor() {
        // Configure email (using SendGrid/SES in production)
        this.transporter = nodemailer_1.default.createTransport({
            host: process.env.SMTP_HOST || "smtp.gmail.com",
            port: parseInt(process.env.SMTP_PORT || "587"),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });
    }
    renderTemplate(template, data) {
        let html = template;
        Object.entries(data).forEach(([key, value]) => {
            html = html.replace(new RegExp(`{{${key}}}`, "g"), String(value));
        });
        return html;
    }
    async sendWelcomeEmail(email, name) {
        const template = `
      <h1>Welcome to Student Intelligence System!</h1>
      <p>Hi {{name}},</p>
      <p>We're excited to have you on board. Your account has been successfully created.</p>
      <h3>Getting Started:</h3>
      <ol>
        <li>Log in to your dashboard</li>
        <li>Complete your profile</li>
        <li>Explore our AI guidance features</li>
      </ol>
      <a href="{{dashboardUrl}}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        Go to Dashboard
      </a>
      <p>If you have any questions, contact us at support@studentintelligence.com</p>
    `;
        const html = this.renderTemplate(template, {
            name,
            dashboardUrl: `${process.env.FRONTEND_URL}/login`,
        });
        await this.send({
            to: email,
            subject: "Welcome to Student Intelligence System!",
            html,
        });
    }
    async sendLowScoreAlert(parentEmail, studentName, subject, score) {
        const template = `
      <h2>⚠️ Low Score Alert</h2>
      <p>Hi Parent,</p>
      <p><strong>{{studentName}}</strong> scored <strong>{{score}}%</strong> in <strong>{{subject}}</strong>.</p>
      <p>This is below their usual performance. We recommend:</p>
      <ul>
        <li>Discussing with the student about challenges faced</li>
        <li>Considering additional tutoring if needed</li>
        <li>Scheduling a session with our counselor</li>
      </ul>
      <a href="{{reportUrl}}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        View Detailed Report
      </a>
    `;
        const html = this.renderTemplate(template, {
            studentName,
            subject,
            score,
            reportUrl: `${process.env.FRONTEND_URL}/parent/reports`,
        });
        await this.send({
            to: parentEmail,
            subject: `Low Score Alert: ${studentName} in ${subject}`,
            html,
        });
    }
    async sendAchievementNotification(parentEmail, studentName, achievement) {
        const template = `
      <h2>🎉 Achievement Unlocked!</h2>
      <p>Hi Parent,</p>
      <p>Great news! <strong>{{studentName}}</strong> has achieved:</p>
      <p style="font-size: 18px; color: #059669;"><strong>{{achievement}}</strong></p>
      <p>Keep encouraging consistent effort and learning!</p>
      <a href="{{dashboardUrl}}" style="background-color: #059669; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        View Progress
      </a>
    `;
        const html = this.renderTemplate(template, {
            studentName,
            achievement,
            dashboardUrl: `${process.env.FRONTEND_URL}/parent`,
        });
        await this.send({
            to: parentEmail,
            subject: `🎉 ${studentName} has achieved: ${achievement}`,
            html,
        });
    }
    async sendSessionReminder(email, name, counselorName, sessionTime) {
        const template = `
      <h2>📅 Session Reminder</h2>
      <p>Hi {{name}},</p>
      <p>This is a reminder about your upcoming counseling session:</p>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p><strong>Counselor:</strong> {{counselorName}}</p>
        <p><strong>Date & Time:</strong> {{sessionTime}}</p>
      </div>
      <p>Please make sure to:</p>
      <ul>
        <li>Prepare any questions or concerns</li>
        <li>Join on time</li>
        <li>Ensure a quiet environment</li>
      </ul>
      <a href="{{sessionUrl}}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        View Session Details
      </a>
    `;
        const html = this.renderTemplate(template, {
            name,
            counselorName,
            sessionTime,
            sessionUrl: `${process.env.FRONTEND_URL}/sessions`,
        });
        await this.send({
            to: email,
            subject: `Reminder: Counseling Session with ${counselorName}`,
            html,
        });
    }
    async sendWeeklyReport(parentEmail, studentName, weeklyScore, strongSubjects, areasToImprove) {
        const template = `
      <h2>📊 Weekly Performance Report</h2>
      <p>Hi Parent,</p>
      <p>Here's <strong>{{studentName}}</strong>'s performance summary for this week:</p>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p><strong>Weekly Average:</strong> <span style="color: #3b82f6; font-size: 20px;">{{weeklyScore}}%</span></p>
        <p><strong>Strong Subjects:</strong> {{strongSubjects}}</p>
        <p><strong>Areas to Improve:</strong> {{areasToImprove}}</p>
      </div>
      <p>Continue monitoring progress and provide necessary support!</p>
      <a href="{{reportUrl}}" style="background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        View Full Report
      </a>
    `;
        const html = this.renderTemplate(template, {
            studentName,
            weeklyScore,
            strongSubjects,
            areasToImprove,
            reportUrl: `${process.env.FRONTEND_URL}/parent/reports`,
        });
        await this.send({
            to: parentEmail,
            subject: `Weekly Report: ${studentName}'s Performance`,
            html,
        });
    }
    async sendGuidanceGenerated(studentEmail, studentName, guidanceSummary) {
        const template = `
      <h2>🎯 Your Personalized Guidance is Ready!</h2>
      <p>Hi {{studentName}},</p>
      <p>Your AI-powered guidance report has been generated!</p>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p>{{guidanceSummary}}</p>
      </div>
      <p>Log in to your dashboard to view your complete guidance including:</p>
      <ul>
        <li>Growth score and progress trends</li>
        <li>Personalized action plan</li>
        <li>Career path suggestions</li>
        <li>Strength & weakness analysis</li>
      </ul>
      <a href="{{guidanceUrl}}" style="background-color: #059669; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
        View Your Guidance
      </a>
    `;
        const html = this.renderTemplate(template, {
            studentName,
            guidanceSummary,
            guidanceUrl: `${process.env.FRONTEND_URL}/student/guidance`,
        });
        await this.send({
            to: studentEmail,
            subject: "🎯 Your Personalized Guidance is Ready!",
            html,
        });
    }
    async send(options) {
        try {
            await this.transporter.sendMail({
                from: process.env.SMTP_FROM || "noreply@studentintelligence.com",
                ...options,
            });
            console.log(`Email sent to ${options.to}`);
        }
        catch (error) {
            console.error("Email send error:", error);
            throw error;
        }
    }
}
exports.EmailService = EmailService;
exports.emailService = new EmailService();
//# sourceMappingURL=EmailService.js.map