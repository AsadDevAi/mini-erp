import { Router } from "express";
import { requireAuth } from "../middleware/authBypass";
import { requireRole } from "../middleware/role";
import {
  createTopicController,
  getGroupTopicsController,
  getTopicByIdController,
  updateTopicController,
  deleteTopicController,
} from "../controllers/topic.controller";

const router = Router({ mergeParams: true });

router.get("/", requireAuth(), getGroupTopicsController);
router.post("/", requireAuth(), requireRole("teacher"), createTopicController);
router.get("/:id", requireAuth(), getTopicByIdController);
router.put("/:id", requireAuth(), requireRole("teacher"), updateTopicController);
router.delete("/:id", requireAuth(), requireRole("teacher"), deleteTopicController);

export default router;
