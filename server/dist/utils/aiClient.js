"use strict";
// Mock AI Client for Student Guidance Generation
// In production, this would integrate with OpenAI, Claude, or another LLM service
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("./logger"));
class MockAIClient {
    /**
     * Analyze student data and generate personalized guidance
     */
    async analyzeStudent(input) {
        try {
            logger_1.default.info(`Analyzing student ${input.student_id}`);
            // Calculate average mark
            const avgMark = input.marks.length > 0
                ? Math.round(input.marks.reduce((a, b) => a + b, 0) / input.marks.length)
                : 70;
            // Simple logic to determine strengths, weaknesses, and recommendations
            const strengths = [];
            const weaknesses = [];
            const recommended_domains = [];
            let risk_level = "low";
            // Mark-based analysis
            if (avgMark >= 80) {
                strengths.push("Strong academic performance");
                recommended_domains.push("Advanced STEM", "Leadership Programs");
            }
            else if (avgMark >= 60) {
                strengths.push("Consistent academic participation");
                recommended_domains.push("Science & Technology", "Creative Arts", "Practical Skills");
            }
            else {
                weaknesses.push("Below average academic performance");
                risk_level = "high";
                recommended_domains.push("Foundation Programs", "Tutoring Support", "Vocational Training");
            }
            // Attendance-based analysis
            if (input.attendance >= 90) {
                strengths.push("Excellent attendance record");
            }
            else if (input.attendance < 75) {
                weaknesses.push("Needs improvement in attendance");
                if (risk_level === "low")
                    risk_level = "medium";
            }
            // Behavior-based analysis
            if (input.behavior_tags.length === 0) {
                strengths.push("Excellent behavior record");
            }
            else if (input.behavior_tags.includes("aggressive")) {
                weaknesses.push("Behavior management needed");
                if (risk_level === "low")
                    risk_level = "medium";
            }
            else if (input.behavior_tags.includes("bullying")) {
                weaknesses.push("Serious behavioral concerns");
                risk_level = "high";
            }
            // Skill-based analysis
            const avgSkillScore = input.skill_test_scores.length > 0
                ? Math.round(input.skill_test_scores.reduce((a, b) => a + b, 0) /
                    input.skill_test_scores.length)
                : 70;
            if (avgSkillScore >= 75) {
                strengths.push("Strong skill assessment scores");
            }
            // Generate next actions
            const next_actions = [
                "Continue engaging in classroom activities",
            ];
            if (avgMark < 75) {
                next_actions.push("Seek additional tutoring support in weak subjects");
            }
            if (input.attendance < 85) {
                next_actions.push("Improve attendance consistency");
            }
            if (input.behavior_tags.length > 0) {
                next_actions.push("Participate in behavioral counseling sessions");
            }
            next_actions.push("Explore summer enrichment programs");
            next_actions.push("Develop a 90-day academic improvement plan");
            const summary = `Student ${input.student_id} shows ${avgMark >= 75 ? "strong" : "developing"} academic performance with an average of ${avgMark}%. ${strengths.length > 0 ? `Key strengths include: ${strengths.slice(0, 2).join(", ")}.` : ""} ${weaknesses.length > 0 ? `Areas for improvement: ${weaknesses.slice(0, 2).join(", ")}.` : ""} Recommended focus areas: ${recommended_domains.slice(0, 2).join(", ")}.`;
            return {
                strengths: strengths.slice(0, 3),
                weaknesses: weaknesses.slice(0, 3),
                next_actions,
                recommended_domains,
                risk_level,
                confidence_score: 0.75 + Math.random() * 0.2, // 0.75-0.95
                summary,
            };
        }
        catch (error) {
            logger_1.default.error("Error in AI client analyzeStudent:", error);
            throw error;
        }
    }
    /**
     * Explain a specific insight about the student
     */
    async explainInsight(insightKey, context) {
        try {
            logger_1.default.info(`Explaining insight: ${insightKey}`);
            const explanations = {
                academic_trend: `Based on the student's recent marks trend (${context.marks?.slice(-3).join(", ")}), there is a ${context.marks && context.marks[context.marks.length - 1] > context.marks[0] ? "positive" : "concerning"} trajectory in their academic performance. This suggests the need for ${context.marks[context.marks.length - 1] > 75 ? "maintaining momentum" : "additional support"}.`,
                behavior_pattern: `The student's behavior record indicates ${context.tags?.length === 0 ? "excellent conduct" : "areas requiring attention"}. Regular counseling and positive reinforcement strategies are recommended.`,
                skill_assessment: `Skill assessment scores of ${context.scores?.join(", ")} indicate ${context.scores?.some((s) => s > 80) ? "strong" : "developing"} capability. Focus on practical application of these skills.`,
                attendance_impact: `With an attendance rate of ${context.attendance}%, the student ${context.attendance >= 90 ? "demonstrates strong commitment" : "may need support in maintaining consistency"}. Regular attendance is crucial for academic success.`,
                domain_recommendation: `${context.domain} is recommended based on the student's performance profile, showing aptitude in ${context.strengths?.join(", ")} and potential for growth in this field.`,
            };
            return (explanations[insightKey] ||
                `Analysis of ${insightKey}: This metric is important for understanding student development and should be monitored regularly.`);
        }
        catch (error) {
            logger_1.default.error("Error in AI client explainInsight:", error);
            throw error;
        }
    }
}
const aiClient = new MockAIClient();
exports.default = aiClient;
//# sourceMappingURL=aiClient.js.map