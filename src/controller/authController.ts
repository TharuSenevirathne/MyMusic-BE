import e, { Request , Response } from "express";
import { IUser, Role, User  } from "../model/userModel";
import { signAccessToken, signRefreshToken } from "../util/token";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { AuthRequest } from "../middleware/authMiddleware";
dotenv.config();

const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body;

        if(!name || !email || !password || !role) {
            return res.status(400).json({ message: "All fields are required!!" });
        }

        if(role !== Role.USER && role !== Role.ARTIST && role !== Role.ADMIN) {
            return res.status(400).json({ message: "Invalid role!!" });
        }

        const existingUser = await User.findOne({ email });

        if(existingUser) {
            return res.status(400).json({ message: "This email is already registered!!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: [role],
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully!!" ,
        data : {
            _id : newUser._id,
            name : newUser.name,
            email : newUser.email,
            role : newUser.role
        }
        });
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error?.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if(!existingUser) {
            return res.status(404).json({ message: "Invalid email or password!!" });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if(!isPasswordValid) {
            return res.status(404).json({ message: "Invalid email or password!!" });
        }

        const accessToken = signAccessToken(existingUser);
        const refreshToken = signRefreshToken(existingUser);

        res.status(200).json({
            messsage: "Login successful!!",
            data: {
                _id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role,
            },
            accessToken, refreshToken });
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error?.message });
    }
};

export const handleRefreshToken = async (req: Request, res: Response) => {

    try{
        const {token} = req.body;

        if(!token) {
            return res.status(401).json({ message: "No token provided!!" });
        }

        const playload = jwt.verify(token, JWT_REFRESH_SECRET);
        const user = await User.findById(playload.sub);

        if(!user) {
            return res.status(401).json({ message: "User not found!!" });
        }

        const accessToken = signAccessToken(user);
        res.status(200).json({ accessToken });
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error?.message || "Invalid or expired token!!" });  
    }
};