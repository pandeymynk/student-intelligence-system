"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const guidanceController_1 = __importDefault(require("../controllers/guidanceController"));
const router = (0, express_1.Router)();
// Generate guidance (calls AI service)
router.post("/generate", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR"), guidanceController_1.default.generate);
// Get guidance history
router.get("/:studentId/history", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getHistory);
// Get latest guidance
router.get("/:studentId/latest", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getLatest);
// Get next actions
router.get("/:studentId/next-actions", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getNextActions);
// Get strengths and weaknesses
router.get("/:studentId/strengths-weaknesses", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getStrengthsAndWeaknesses);
// Get suggested domains
router.get("/:studentId/domains", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getDomains);
// Explain an insight
router.post("/explain", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR", "STUDENT", "PARENT"), guidanceController_1.default.explain);
// Create a report
router.post("/report/create", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR"), guidanceController_1.default.createReport);
// Get reports for a student
router.get("/:studentId/reports", auth_1.authMiddleware, auth_1.requireAuth, guidanceController_1.default.getReports);
// Check if intervention is needed
router.get("/:studentId/check-intervention", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR"), guidanceController_1.default.checkIntervention);
exports.default = router;
//# sourceMappingURL=guidance.js.map