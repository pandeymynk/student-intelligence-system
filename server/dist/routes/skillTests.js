"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const skillTestController_1 = __importDefault(require("../controllers/skillTestController"));
const router = (0, express_1.Router)();
// Record skill test
router.post("/", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR"), skillTestController_1.default.record);
// Get skill test history
router.get("/:studentId", auth_1.authMiddleware, auth_1.requireAuth, skillTestController_1.default.getHistory);
// Get tests by skill
router.get("/:studentId/skill", auth_1.authMiddleware, auth_1.requireAuth, skillTestController_1.default.getBySkill);
// Get tests by category
router.get("/:studentId/category", auth_1.authMiddleware, auth_1.requireAuth, skillTestController_1.default.getByCategory);
// Get skill profile
router.get("/:studentId/profile", auth_1.authMiddleware, auth_1.requireAuth, skillTestController_1.default.getProfile);
// Get monthly progress
router.get("/:studentId/progress", auth_1.authMiddleware, auth_1.requireAuth, skillTestController_1.default.getMonthlyProgress);
exports.default = router;
//# sourceMappingURL=skillTests.js.map