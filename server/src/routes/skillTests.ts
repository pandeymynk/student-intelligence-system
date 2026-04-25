import { Router } from "express";
import { authMiddleware, requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import SkillTestController from "../controllers/skillTestController";

const router = Router();

// Record skill test
router.post(
  "/",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR"),
  SkillTestController.record,
);

// Get skill test history
router.get(
  "/:studentId",
  authMiddleware,
  requireAuth,
  SkillTestController.getHistory,
);

// Get tests by skill
router.get(
  "/:studentId/skill",
  authMiddleware,
  requireAuth,
  SkillTestController.getBySkill,
);

// Get tests by category
router.get(
  "/:studentId/category",
  authMiddleware,
  requireAuth,
  SkillTestController.getByCategory,
);

// Get skill profile
router.get(
  "/:studentId/profile",
  authMiddleware,
  requireAuth,
  SkillTestController.getProfile,
);

// Get monthly progress
router.get(
  "/:studentId/progress",
  authMiddleware,
  requireAuth,
  SkillTestController.getMonthlyProgress,
);

export default router;
