export declare class StudentService {
    create(schoolId: string, userId: string, grade: string, stream: string, parentId?: string, rollNumber?: string): Promise<any>;
    getById(studentId: string): Promise<any>;
    getBySchool(schoolId: string, limit?: number, offset?: number): Promise<{
        students: any;
        total: any;
        limit: number;
        offset: number;
    }>;
    bulkCreate(schoolId: string, students: Array<{
        email: string;
        name: string;
        grade: string;
        stream: string;
        rollNumber?: string;
        parentEmail?: string;
    }>): Promise<{
        created: number;
        failed: number;
        errors: string[];
    }>;
    update(studentId: string, data: {
        grade?: string;
        stream?: string;
        parentId?: string;
    }): Promise<any>;
    delete(studentId: string): Promise<any>;
    getStudentProfile(studentId: string): Promise<any>;
}
declare const _default: StudentService;
export default _default;
//# sourceMappingURL=studentService.d.ts.map