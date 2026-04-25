"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const performanceController_1 = __importDefault(require("../controllers/performanceController"));
const router = (0, express_1.Router)();
// Record marks
router.post("/", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), performanceController_1.default.record);
// Get marks history for a student
router.get("/student/:studentId", auth_1.authMiddleware, auth_1.requireAuth, performanceController_1.default.getHistory);
// Get marks by subject
router.get("/student/:studentId/subject", auth_1.authMiddleware, auth_1.requireAuth, performanceController_1.default.getBySubject);
// Get subject trend
router.get("/student/:studentId/trend", auth_1.authMiddleware, auth_1.requireAuth, performanceController_1.default.getSubjectTrend);
// Bulk import marks (CSV)
router.post("/bulk/import", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), performanceController_1.default.bulkImport);
// Get comparison stats for school
router.get("/school/:schoolId/comparison", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), performanceController_1.default.getComparison);
exports.default = router;
//# sourceMappingURL=performance.js.map