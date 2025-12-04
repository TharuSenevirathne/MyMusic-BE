import { Request, Response } from "express";
import { Playlist } from "../model/playListModel";
import { AuthRequest } from "../middleware/authMiddleware";


export const createPlaylist = async (req: AuthRequest, res: Response) => {
  try {
    const { name, songs, coverImage } = req.body;

    const playlist = await Playlist.create({
      name,
      songs: songs || [],
      coverImage: coverImage || null,
      owner: req.user.id,
    });

    res.status(201).json({
      message: "Playlist created successfully",
      playlist,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const updatePlaylist = async (req: AuthRequest, res: Response) => {
  try {
    const playlistId = req.params.id;

    const playlist = await Playlist.findOne({
      _id: playlistId,
      owner: req.user.id, // Only owner can update
    });

    if (!playlist) {
      return res.status(404).json({ message: "Playlist not found or not yours" });
    }

    const updated = await Playlist.findByIdAndUpdate(
      playlistId,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Playlist updated successfully",
      playlist: updated,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const deletePlaylist = async (req: AuthRequest, res: Response) => {
  try {
    const playlistId = req.params.id;

    const deleted = await Playlist.findOneAndDelete({
      _id: playlistId,
      owner: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Playlist not found or not yours",
      });
    }

    res.status(200).json({
      message: "Playlist deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
