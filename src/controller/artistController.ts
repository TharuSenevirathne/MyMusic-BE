import { Request, Response } from "express";
import { User, Role } from "../model/userModel";
import { ArtistProfile } from "../model/artistModel";
import bcrypt from "bcryptjs";

export const createArtist = async (req: Request, res: Response) => {
    try {
        const { name, email, password, bio, profileImage } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "Email already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const artistUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: [Role.ARTIST],
        });

        const profile = await ArtistProfile.create({
            artistId: artistUser._id,
            name,
            bio: bio || "",
            profileImage: profileImage || "",
            followers: []
        });

        return res.status(201).json({
            message: "Artist created successfully",
            data: { user: artistUser, profile }
        });

    } catch (error: any) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

export const updateArtist = async (req: Request, res: Response) => {
    try {
        const artistName = req.params.artistName;;
        const { name, bio, profileImage } = req.body;

        const artistProfile = await ArtistProfile.findOneAndUpdate(
            { artistName },
            { name, bio, profileImage },
            { new: true }
        );

        if (!artistProfile) {
            return res.status(404).json({ message: "Artist not found" });
        }

        return res.status(200).json({
            message: "Artist updated successfully",
            data: artistProfile,
        });

    } catch (error: any) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

export const deleteArtist = async (req: Request, res: Response) => {
    try {
        const artistName = req.params.artistName;

        const deletedProfile = await ArtistProfile.findOneAndDelete({ artistName });
        await User.findByIdAndDelete(artistName); 

        if (!deletedProfile) {
            return res.status(404).json({ message: "Artist not found" });
        }

        return res.status(200).json({ message: "Artist deleted successfully" });

    } catch (error: any) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

export const getAllArtists = async (_req: Request, res: Response) => {
    try {
        const artists = await ArtistProfile.find().populate("artistName");

        return res.status(200).json({
            message: "All artists fetched",
            data: artists
        });

    } catch (error: any) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

export const searchArtist = async (req: Request, res: Response) => {
    try {
        const { query } = req.params;

        let artist;

        // Search by MongoId
        if (query.match(/^[0-9a-fA-F]{24}$/)) {
            artist = await ArtistProfile.findOne({ artistId: query }).populate("artistId");
        } 
        else {
            // Search by Name 
            artist = await ArtistProfile.findOne({
                name: { $regex: new RegExp(query, "i") }
            }).populate("artistId");
        }

        if (!artist) return res.status(404).json({ message: "Artist not found" });

        return res.status(200).json({ data: artist });

    } catch (error: any) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};