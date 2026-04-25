export declare class SchoolService {
    create(adminId: string, name: string, location: string, city: string, state: string, pincode?: string): Promise<any>;
    getById(schoolId: string): Promise<any>;
    update(schoolId: string, data: {
        name?: string;
        location?: string;
        city?: string;
        state?: string;
    }): Promise<any>;
    getAtRiskStudents(schoolId: string): Promise<any>;
    getClassPerformanceSummary(schoolId: string, grade?: string): Promise<{
        totalStudents: any;
        byGrade: Record<string, any>;
        subjectPerformance: Record<string, {
            avg: number;
            count: number;
        }>;
    }>;
    getWeeklyReport(schoolId: string): Promise<{
        school: any;
        weekOf: string;
        newMarksRecorded: any;
        newIncidents: any;
        atRiskCount: any;
        classPerformance: {
            totalStudents: any;
            byGrade: Record<string, any>;
            subjectPerformance: Record<string, {
                avg: number;
                count: number;
            }>;
        };
    }>;
}
declare const _default: SchoolService;
export default _default;
//# sourceMappingURL=schoolService.d.ts.map