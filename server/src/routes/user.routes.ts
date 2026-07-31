import { Router } from "express";
import { requireAuth } from "@clerk/express";
import { syncUserController } from "../controllers/user.controller";

const router = Router();

router.post("/sync", requireAuth(), syncUserController);

export default router;
