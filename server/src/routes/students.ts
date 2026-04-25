import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import StudentController from "../controllers/studentController";

const router = Router();

// Create student
router.post(
  "/",
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  StudentController.create,
);

// Get student by ID
router.get("/:id", requireAuth, StudentController.getById);

// Get student profile (with summary stats)
router.get(
  "/:id/profile",
  requireAuth,
  StudentController.getProfile,
);

// Get all students in a school
router.get(
  "/school/:schoolId",
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  StudentController.getBySchool,
);

// Bulk create students
router.post(
  "/bulk/import",
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  StudentController.bulkCreate,
);

// Update student
router.put(
  "/:id",
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  StudentController.update,
);

// Delete student
router.delete(
  "/:id",
  requireAuth,
  requireRole("SCHOOL", "ADMIN"),
  StudentController.delete,
);

export default router;
