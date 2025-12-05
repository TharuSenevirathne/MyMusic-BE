import { Request, Response } from "express";
import { Album } from "../model/albumModel";
import { AuthRequest } from "../middleware/authMiddleware";

export const createAlbum = async (req: AuthRequest, res: Response) => {
  try {
    const { title, artist, coverImage, releaseDate, songs } = req.body;

    const album = await Album.create({
      title,
      artist,
      coverImage,
      releaseDate: releaseDate || Date.now(),
      songs: songs || []
    });

    return res.status(201).json({
      message: "Album created successfully",
      data: album
    });

  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
};


export const getAllAlbums = async (_req: Request, res: Response) => {
  try {
    const albums = await Album.find()
      .populate("artist")
      .populate("songs");

    return res.status(200).json({
      message: "Albums fetched successfully",
      data: albums,
    });

  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
};


export const getAlbumByTitle = async (req: Request, res: Response) => {
    try {
        const { title } = req.params;

        const album = await Album.findOne({ title: { $regex: new RegExp("^" + title + "$", "i") } })
            .populate("artist")
            .populate("songs");

        if (!album) {
            return res.status(404).json({ message: "Album not found!" });
        }

        res.status(200).json(album);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
};



export const updateAlbum = async (req: AuthRequest, res: Response) => {
  try {
    const title = req.params.title;
    const updatedAlbum = await Album.findOneAndUpdate(
      { title },
      req.body,
      { new: true }
    );

    if (!updatedAlbum) {
      return res.status(404).json({ message: "Album not found" });
    }

    return res.status(200).json({
      message: "Album updated successfully",
      data: updatedAlbum,
    });

  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
};


export const deleteAlbum = async (req: AuthRequest, res: Response) => {
  try {
    const title = req.params.title;
    
    const deleted = await Album.findOneAndDelete({ title });

    if (!deleted) {
      return res.status(404).json({ message: "Album not found" });
    }

    return res.status(200).json({
      message: "Album deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
};
