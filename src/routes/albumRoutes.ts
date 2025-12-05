import express from "express";
import {createAlbum,getAllAlbums,getAlbumByTitle,updateAlbum,deleteAlbum} from "../controller/albumController";
import { authenticate } from "../middleware/authMiddleware";
import { requireRole } from "../middleware/roleMiddleware";
import { Role } from "../model/userModel";

const router = express.Router();

router.post( "/create",authenticate,requireRole([Role.ARTIST]));
router.put("/:title",authenticate,requireRole([Role.ARTIST]),updateAlbum);
router.delete("/:title",authenticate,requireRole([Role.ARTIST]),deleteAlbum);

router.get("/", getAllAlbums);
router.get("/:title",getAlbumByTitle );

export default router;
