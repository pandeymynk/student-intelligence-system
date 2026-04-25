import { Router } from "express";
import { authMiddleware, requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import SchoolController from "../controllers/schoolController";

const router = Router();

// Create school
router.post(
  "/",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.create,
);

// Get school by ID
router.get("/:id", authMiddleware, requireAuth, SchoolController.getById);

// Update school
router.put(
  "/:id",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.update,
);

// Dashboard endpoints
router.get(
  "/:schoolId/dashboard",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.getDashboard,
);

router.get(
  "/:schoolId/at-risk",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.getAtRiskStudents,
);

router.get(
  "/:schoolId/performance",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.getClassPerformance,
);

router.get(
  "/:schoolId/weekly-report",
  authMiddleware,
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  SchoolController.getWeeklyReport,
);

export default router;
