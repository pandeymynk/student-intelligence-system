export declare class SkillTestService {
    record(studentId: string, skillName: string, category: string, score: number, testDate?: Date): Promise<any>;
    getHistory(studentId: string, limit?: number, offset?: number): Promise<{
        tests: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    getBySkill(studentId: string, skillName: string): Promise<any>;
    getByCategory(studentId: string, category: string): Promise<any>;
    getSkillProfile(studentId: string): Promise<{
        totalSkillsAssessed: number;
        categories: Set<unknown>;
        bySkill: Record<string, {
            latest: number;
            average: number;
            tests: number;
            trend: string;
        }>;
        byCategory: Record<string, {
            average: number;
            tests: number;
        }>;
        strengthSkills: {
            skillName: string;
            score: number;
        }[];
        developmentSkills: {
            skillName: string;
            score: number;
        }[];
    }>;
    getMonthlyProgress(studentId: string): Promise<{
        period: string;
        totalTests: any;
        averageScore: string | number;
        skillsImproved: Set<string>;
        skillsDeclined: Set<string>;
        bySkill: Record<string, {
            tests: number;
            trend: string;
            improvement: number;
        }>;
    }>;
}
declare const _default: SkillTestService;
export default _default;
//# sourceMappingURL=skillTestService.d.ts.map