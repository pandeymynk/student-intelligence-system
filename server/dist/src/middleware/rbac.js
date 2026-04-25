"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roles = exports.requireRole = void 0;
// RBAC (Role-Based Access Control) middleware
const roles = {
    STUDENT: 1,
    PARENT: 2,
    COUNSELOR: 3,
    SCHOOL_ADMIN: 4,
    SUPER_ADMIN: 5,
};
exports.roles = roles;
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const userRoleLevel = roles[req.user.role];
        const isAllowed = allowedRoles.some((role) => {
            const roleLevel = roles[role];
            return userRoleLevel >= roleLevel;
        });
        if (!isAllowed) {
            return res.status(403).json({ success: false, message: "Forbidden" });
        }
        next();
    };
};
exports.requireRole = requireRole;
//# sourceMappingURL=rbac.js.map