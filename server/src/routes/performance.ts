import { Router } from "express";
import { authMiddleware, requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import PerformanceController from "../controllers/performanceController";

const router = Router();

// Record marks
router.post(
  "/",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  PerformanceController.record,
);

// Get marks history for a student
router.get(
  "/student/:studentId",
  authMiddleware,
  requireAuth,
  PerformanceController.getHistory,
);

// Get marks by subject
router.get(
  "/student/:studentId/subject",
  authMiddleware,
  requireAuth,
  PerformanceController.getBySubject,
);

// Get subject trend
router.get(
  "/student/:studentId/trend",
  authMiddleware,
  requireAuth,
  PerformanceController.getSubjectTrend,
);

// Bulk import marks (CSV)
router.post(
  "/bulk/import",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  PerformanceController.bulkImport,
);

// Get comparison stats for school
router.get(
  "/school/:schoolId/comparison",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  PerformanceController.getComparison,
);

export default router;
