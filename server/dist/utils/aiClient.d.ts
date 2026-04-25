interface StudentAnalysisInput {
    student_id: string;
    marks: number[];
    attendance: number;
    behavior_tags: string[];
    skill_test_scores: number[];
}
interface GuidanceOutput {
    strengths: string[];
    weaknesses: string[];
    next_actions: string[];
    recommended_domains: string[];
    risk_level: "low" | "medium" | "high";
    confidence_score: number;
    summary: string;
}
declare class MockAIClient {
    /**
     * Analyze student data and generate personalized guidance
     */
    analyzeStudent(input: StudentAnalysisInput): Promise<GuidanceOutput>;
    /**
     * Explain a specific insight about the student
     */
    explainInsight(insightKey: string, context: any): Promise<string>;
}
declare const aiClient: MockAIClient;
export default aiClient;
//# sourceMappingURL=aiClient.d.ts.map