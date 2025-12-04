import express from "express";
import { createMusic, getAllMusic, getMusicByTitle, updateMusicByTitle, deleteMusicByTitle} from "../controller/musicController";

import { authenticate } from "../middleware/authMiddleware";
import { requireRole } from "../middleware/roleMiddleware";
import { Role } from "../model/userModel";

const router = express.Router();

router.get("/", getAllMusic);
router.get("/:title", getMusicByTitle);

router.post("/add",authenticate,requireRole([Role.ARTIST]),createMusic);
router.put("/update/:title",authenticate,requireRole([Role.ARTIST]),updateMusicByTitle);
router.delete("/delete/:title",authenticate,requireRole([Role.ARTIST]),deleteMusicByTitle);
export default router;
