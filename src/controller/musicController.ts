import { Request, Response } from "express";
import { Music } from "../model/musicModel";
import { AuthRequest } from "../middleware/authMiddleware";

export const createMusic = async (req: AuthRequest, res: Response) => {

  try {
    const { title, artist, album, duration, audioUrl, thumbnailUrl } = req.body;

    if (!title || !artist || !duration || !audioUrl || !thumbnailUrl) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const newMusic = new Music({
      title,
      artist,
      album,
      duration,
      audioUrl,
      thumbnailUrl,
      uploadedBy: req.user.sub, // User ID
    });

    await newMusic.save();

    res.status(201).json({
      message: "Music uploaded successfully",
      data: newMusic,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const getAllMusic = async (req: Request, res: Response) => {
  try {
    const musicList = await Music.find().populate("uploadedBy", "name email");
    res.status(200).json(musicList);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const getMusicById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const music = await Music.findById(id).populate("uploadedBy", "name email");

    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }

    res.status(200).json(music);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const updateMusic = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const music = await Music.findById(id);

    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }

    if (music.uploadedBy.toString() !== req.user.sub) {
      return res.status(403).json({ message: "Unauthorized to update this song" });
    }

    Object.assign(music, req.body);

    await music.save();

    res.status(200).json({ message: "Music updated successfully", data: music });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteMusic = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const music = await Music.findById(id);

    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }

    if (music.uploadedBy.toString() !== req.user.sub) {
      return res.status(403).json({ message: "Unauthorized to delete this song" });
    }

    await music.deleteOne();

    res.status(200).json({ message: "Music deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
