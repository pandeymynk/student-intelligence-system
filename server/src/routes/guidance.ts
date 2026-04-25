import { Router } from "express";
import { authMiddleware, requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import GuidanceController from "../controllers/guidanceController";

const router = Router();

// Generate guidance (calls AI service)
router.post(
  "/generate",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR"),
  GuidanceController.generate,
);

// Get guidance history
router.get(
  "/:studentId/history",
  authMiddleware,
  requireAuth,
  GuidanceController.getHistory,
);

// Get latest guidance
router.get(
  "/:studentId/latest",
  authMiddleware,
  requireAuth,
  GuidanceController.getLatest,
);

// Get next actions
router.get(
  "/:studentId/next-actions",
  authMiddleware,
  requireAuth,
  GuidanceController.getNextActions,
);

// Get strengths and weaknesses
router.get(
  "/:studentId/strengths-weaknesses",
  authMiddleware,
  requireAuth,
  GuidanceController.getStrengthsAndWeaknesses,
);

// Get suggested domains
router.get(
  "/:studentId/domains",
  authMiddleware,
  requireAuth,
  GuidanceController.getDomains,
);

// Explain an insight
router.post(
  "/explain",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR", "STUDENT", "PARENT"),
  GuidanceController.explain,
);

// Create a report
router.post(
  "/report/create",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR"),
  GuidanceController.createReport,
);

// Get reports for a student
router.get(
  "/:studentId/reports",
  authMiddleware,
  requireAuth,
  GuidanceController.getReports,
);

// Check if intervention is needed
router.get(
  "/:studentId/check-intervention",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN", "COUNSELOR"),
  GuidanceController.checkIntervention,
);

export default router;
