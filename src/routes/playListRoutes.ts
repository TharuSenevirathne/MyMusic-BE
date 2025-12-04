import express from "express";
import { authenticate } from "../middleware/authMiddleware";
import { createPlaylist, updatePlaylist, deletePlaylist } from "../controller/playListController";

const router = express.Router();

router.post("/create", authenticate, createPlaylist);
router.put("/:id", authenticate, updatePlaylist);
router.delete("/:id", authenticate, deletePlaylist);

export default router;
