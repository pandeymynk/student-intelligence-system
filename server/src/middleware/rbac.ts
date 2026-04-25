// RBAC (Role-Based Access Control) middleware
const roleAliases: Record<string, string> = {
  ADMIN: "SUPER_ADMIN",
  SUPER_ADMIN: "SUPER_ADMIN",
  SCHOOL: "SCHOOL_ADMIN",
  SCHOOL_ADMIN: "SCHOOL_ADMIN",
  COUNSELOR: "COUNSELOR",
  PARENT: "PARENT",
  STUDENT: "STUDENT",
};

const roleLevels: Record<string, number> = {
  STUDENT: 1,
  PARENT: 2,
  COUNSELOR: 3,
  SCHOOL_ADMIN: 4,
  SUPER_ADMIN: 5,
};

const normalizeRole = (role: string) => roleAliases[role] || role;

const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const userRole = normalizeRole(req.user.role);
    const userRoleLevel = roleLevels[userRole] || 0;
    const normalizedAllowed = allowedRoles.map(normalizeRole);
    const isAllowed = normalizedAllowed.some((role) => {
      const roleLevel = roleLevels[role] || 0;
      return userRoleLevel >= roleLevel;
    });

    if (!isAllowed) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    next();
  };
};

export { requireRole, roleLevels as roles };
