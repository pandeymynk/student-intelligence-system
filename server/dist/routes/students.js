"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const studentController_1 = __importDefault(require("../controllers/studentController"));
const router = (0, express_1.Router)();
// Create student
router.post("/", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), studentController_1.default.create);
// Get student by ID
router.get("/:id", auth_1.authMiddleware, auth_1.requireAuth, studentController_1.default.getById);
// Get student profile (with summary stats)
router.get("/:id/profile", auth_1.authMiddleware, auth_1.requireAuth, studentController_1.default.getProfile);
// Get all students in a school
router.get("/school/:schoolId", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), studentController_1.default.getBySchool);
// Bulk create students
router.post("/bulk/import", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), studentController_1.default.bulkCreate);
// Update student
router.put("/:id", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), studentController_1.default.update);
// Delete student
router.delete("/:id", auth_1.authMiddleware, auth_1.requireAuth, (0, rbac_1.requireRole)("SCHOOL", "ADMIN"), studentController_1.default.delete);
exports.default = router;
//# sourceMappingURL=students.js.map