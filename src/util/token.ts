import { IUser } from "../model/userModel";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

export const signAccessToken = (user: IUser) : string => {
    return jwt.sign({
        sub: user._id.toString(),
        role: user.role
    }, JWT_SECRET, {
        expiresIn: "1d"
    });
};

export const signRefreshToken = (user: IUser) : string => {
    return jwt.sign({
        sub: user._id.toString(),
    }, JWT_REFRESH_SECRET, {
        expiresIn: "7d"
    });
};