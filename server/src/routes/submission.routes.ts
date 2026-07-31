import { Router } from "express";
import { requireAuth } from "../middleware/authBypass";
import { requireRole } from "../middleware/role";
import { upload } from "../middleware/upload";
import {
  submitHomeworkController,
  getHomeworkSubmissionsController,
  getStudentSubmissionsController,
  gradeSubmissionController,
} from "../controllers/submission.controller";

const router = Router();

router.post(
  "/homework/:homeworkId",
  requireAuth(),
  requireRole("student"),
  upload.single("file"),
  submitHomeworkController
);

router.get(
  "/homework/:homeworkId",
  requireAuth(),
  requireRole("teacher"),
  getHomeworkSubmissionsController
);

router.get(
  "/my",
  requireAuth(),
  requireRole("student"),
  getStudentSubmissionsController
);

router.patch(
  "/:id/grade",
  requireAuth(),
  requireRole("teacher"),
  gradeSubmissionController
);

export default router;
