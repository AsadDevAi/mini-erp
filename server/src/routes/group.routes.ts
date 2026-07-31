import { Router } from "express";
import { requireAuth } from "../middleware/authBypass";
import { requireRole } from "../middleware/role";
import {
  createGroupController,
  getTeacherGroupsController,
  getGroupByIdController,
  joinGroupController,
  getStudentGroupsController,
  removeMemberController,
} from "../controllers/group.controller";

const router = Router();

router.post("/", requireAuth(), requireRole("teacher"), createGroupController);
router.get("/teacher", requireAuth(), requireRole("teacher"), getTeacherGroupsController);
router.get("/student", requireAuth(), requireRole("student"), getStudentGroupsController);
router.get("/:id", requireAuth(), getGroupByIdController);
router.post("/join", requireAuth(), requireRole("student"), joinGroupController);
router.delete("/:id/members/:memberId", requireAuth(), requireRole("teacher"), removeMemberController);

export default router;
