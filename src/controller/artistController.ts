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
