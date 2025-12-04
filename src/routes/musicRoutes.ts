import express from "express";
import { createMusic, getAllMusic, getMusicById, updateMusic, deleteMusic } from "../controller/musicController";
import { authenticate as verifyToken } from "../middleware/authMiddleware";
import { requireRole as requireArtistOrAdmin } from "../middleware/roleMiddleware";

const router = express.Router();


router.get("/", getAllMusic);
router.get("/id", getMusicById);


router.post("/", verifyToken, requireArtistOrAdmin, createMusic);
router.put("/id", verifyToken, requireArtistOrAdmin, updateMusic);
router.delete("/id", verifyToken, requireArtistOrAdmin, deleteMusic);

export default router;
