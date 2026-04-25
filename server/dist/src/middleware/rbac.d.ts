declare const roles: {
    STUDENT: number;
    PARENT: number;
    COUNSELOR: number;
    SCHOOL_ADMIN: number;
    SUPER_ADMIN: number;
};
declare const requireRole: (...allowedRoles: any[]) => (req: any, res: any, next: any) => any;
export { requireRole, roles };
//# sourceMappingURL=rbac.d.ts.map