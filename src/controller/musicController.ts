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


export const getMusicByTitle = async (req: Request, res: Response) => {
  try {
    const music = await Music.findOne({ title: req.params.title });
    if (!music) {
      return res.status(404).json({ message: "Music not found" });
    }
    res.status(200).json(music);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


export const updateMusicByTitle = async (req: Request, res: Response) => {
  try {
    const updated = await Music.findOneAndUpdate(
      { title: req.params.title },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Music not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


export const deleteMusicByTitle = async (req: Request, res: Response) => {
  try {
    const deleted = await Music.findOneAndDelete({
      title: req.params.title,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Music not found" });
    }

    res.status(200).json({ message: "Music deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
