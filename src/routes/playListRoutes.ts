import express from "express";
import { createPlaylist, updatePlaylist, deletePlaylist } from "../controller/playlistController";

import { authenticate } from "../middleware/authMiddleware";
import { requireRole } from "../middleware/roleMiddleware";
import { Role } from "../model/userModel";

const router = express.Router();

router.post("/create",authenticate,requireRole([Role.USER]),createPlaylist);
router.put("/update/:id",authenticate,requireRole([Role.USER]),updatePlaylist);
router.delete("/delete/:id",authenticate,requireRole([Role.USER]),deletePlaylist);

export default router;
