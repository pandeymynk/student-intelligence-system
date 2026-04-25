export declare class BehaviorService {
    record(studentId: string, tag: string, severity?: "Positive" | "Normal" | "Warning" | "Incident", description?: string, incidentDate?: Date): Promise<any>;
    getHistory(studentId: string, limit?: number, offset?: number): Promise<{
        records: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    getByTag(studentId: string, tag: string): Promise<any>;
    getBehaviorSummary(studentId: string): Promise<{
        totalRecords: any;
        byTag: Record<string, {
            count: number;
            positive: number;
            warning: number;
            incident: number;
        }>;
        bySeverity: {
            Positive: number;
            Normal: number;
            Warning: number;
            Incident: number;
        };
        riskScore: number;
    }>;
    getPositiveRecognitions(studentId: string): Promise<any>;
    getConcerns(studentId: string): Promise<any>;
    getTrendByTag(studentId: string, tag: string, days?: number): Promise<{
        tag: string;
        period: string;
        recordCount: any;
        severity: {
            Positive: number;
            Normal: number;
            Warning: number;
            Incident: number;
        };
        recentTrend: "stable";
        history: any;
    }>;
}
declare const _default: BehaviorService;
export default _default;
//# sourceMappingURL=behaviorService.d.ts.map