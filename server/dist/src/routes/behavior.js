"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const behaviorController_1 = __importDefault(require("../controllers/behaviorController"));
const router = (0, express_1.Router)();
// Record behavior
router.post("/", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN", "COUNSELOR"), behaviorController_1.default.record);
// Get behavior history
router.get("/:studentId", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getHistory);
// Get behavior by tag
router.get("/:studentId/tag", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getByTag);
// Get behavior summary
router.get("/:studentId/summary", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getSummary);
// Get positive recognitions
router.get("/:studentId/recognitions", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getPositiveRecognitions);
// Get concerns
router.get("/:studentId/concerns", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getConcerns);
// Get trend for specific tag
router.get("/:studentId/trend", auth_1.authMiddleware, auth_1.requireAuth, behaviorController_1.default.getTrend);
exports.default = router;
//# sourceMappingURL=behavior.js.map