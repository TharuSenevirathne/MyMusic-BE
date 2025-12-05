import express from "express";
import { upgradeSubscription, cancelSubscription, checkStatus } from "../controller/subscriptionController";
import { authenticate as authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/upgrade", authMiddleware, upgradeSubscription);
router.post("/cancel", authMiddleware, cancelSubscription);
router.get("/status", authMiddleware, checkStatus);

export default router;
