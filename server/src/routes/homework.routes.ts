import { Router } from "express";
import { requireAuth } from "../middleware/authBypass";
import { requireRole } from "../middleware/role";
import {
  createHomeworkController,
  getGroupHomeworksController,
  getHomeworkByIdController,
  updateHomeworkController,
  deleteHomeworkController,
} from "../controllers/homework.controller";

const router = Router({ mergeParams: true });

router.get("/", requireAuth(), getGroupHomeworksController);
router.post("/", requireAuth(), requireRole("teacher"), createHomeworkController);
router.get("/:id", requireAuth(), getHomeworkByIdController);
router.put("/:id", requireAuth(), requireRole("teacher"), updateHomeworkController);
router.delete("/:id", requireAuth(), requireRole("teacher"), deleteHomeworkController);

export default router;
