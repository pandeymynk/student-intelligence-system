"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const schoolController_1 = __importDefault(require("../controllers/schoolController"));
const router = (0, express_1.Router)();
// Create school
router.post("/", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.create);
// Get school by ID
router.get("/:id", auth_1.authMiddleware, auth_1.requireAuth, schoolController_1.default.getById);
// Update school
router.put("/:id", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.update);
// Dashboard endpoints
router.get("/:schoolId/dashboard", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.getDashboard);
router.get("/:schoolId/at-risk", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.getAtRiskStudents);
router.get("/:schoolId/performance", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.getClassPerformance);
router.get("/:schoolId/weekly-report", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), schoolController_1.default.getWeeklyReport);
exports.default = router;
//# sourceMappingURL=school.js.map