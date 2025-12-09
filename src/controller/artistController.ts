import { Request, Response } from "express";
import { User, Role } from "../model/userModel";
import bcrypt from "bcryptjs";

export const createArtist = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "Email already in use" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const artist = await User.create({
            name,
            email,
            password: hashedPassword,
            role: [Role.ARTIST],
        });

        res.status(201).json({
            message: "Artist created successfully by admin",
            data: artist,
        });

    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
