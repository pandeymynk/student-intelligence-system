export declare class PerformanceService {
    record(studentId: string, schoolId: string, subject: string, marks: number, totalMarks: number, examType: string, examDate: Date): Promise<any>;
    getHistory(studentId: string, limit?: number, offset?: number): Promise<{
        records: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    getBySubject(studentId: string, subject: string): Promise<any>;
    getSubjectTrend(studentId: string, subject: string): Promise<{
        subject: string;
        recordCount: any;
        latest: any;
        average: string;
        trend: "stable";
        history: any;
    }>;
    bulkImportCSV(schoolId: string, csvContent: string): Promise<{
        created: number;
        failed: number;
        errors: string[];
    }>;
    getComparisonStats(schoolId: string, subject?: string): Promise<any>;
}
declare const _default: PerformanceService;
export default _default;
//# sourceMappingURL=performanceService.d.ts.map