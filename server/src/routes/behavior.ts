import { Router } from "express";
import { authMiddleware, requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import BehaviorController from "../controllers/behaviorController";

const router = Router();

// Record behavior
router.post(
  "/",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR"),
  BehaviorController.record,
);

// Get behavior history
router.get(
  "/:studentId",
  authMiddleware,
  requireAuth,
  BehaviorController.getHistory,
);

// Get behavior by tag
router.get(
  "/:studentId/tag",
  authMiddleware,
  requireAuth,
  BehaviorController.getByTag,
);

// Get behavior summary
router.get(
  "/:studentId/summary",
  authMiddleware,
  requireAuth,
  BehaviorController.getSummary,
);

// Get positive recognitions
router.get(
  "/:studentId/recognitions",
  authMiddleware,
  requireAuth,
  BehaviorController.getPositiveRecognitions,
);

// Get concerns
router.get(
  "/:studentId/concerns",
  authMiddleware,
  requireAuth,
  BehaviorController.getConcerns,
);

// Get trend for specific tag
router.get(
  "/:studentId/trend",
  authMiddleware,
  requireAuth,
  BehaviorController.getTrend,
);

export default router;
