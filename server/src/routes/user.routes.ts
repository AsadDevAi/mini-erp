import { Router } from "express";
import { requireAuth } from "../middleware/authBypass";
import { syncUserController } from "../controllers/user.controller";

const router = Router();

router.post("/sync", requireAuth(), syncUserController);

export default router;
