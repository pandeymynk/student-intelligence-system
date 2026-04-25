export declare class GuidanceService {
    generateGuidance(studentId: string): Promise<{
        logId: any;
        strengths: string[];
        weaknesses: string[];
        next_actions: string[];
        recommended_domains: string[];
        risk_level: "low" | "medium" | "high";
        confidence_score: number;
        summary: string;
    }>;
    getGuidanceHistory(studentId: string, limit?: number, offset?: number): Promise<{
        logs: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    getLatestGuidance(studentId: string): Promise<any>;
    getNextActions(studentId: string): Promise<any>;
    getStrengthsAndWeaknesses(studentId: string): Promise<{
        strengths: any;
        weaknesses: any;
        learningStyle: any;
        growthScore: any;
    }>;
    getSuggestedDomains(studentId: string): Promise<any>;
    explainInsight(insightKey: string, context: any): Promise<string>;
    createReport(studentId: string, reportType?: string, isPremium?: boolean): Promise<any>;
    getReports(studentId: string, limit?: number): Promise<any>;
    shouldTriggerIntervention(studentId: string): Promise<{
        shouldIntervene: boolean;
        reasons: string[];
    }>;
}
declare const _default: GuidanceService;
export default _default;
//# sourceMappingURL=guidanceService.d.ts.map