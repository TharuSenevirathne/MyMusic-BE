import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

export interface AuthRequest extends Request {
    user?: any;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No Token Provided!!" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded: any = jwt.verify(token, JWT_SECRET);

        req.user = {
            sub: decoded.sub,
            roles: decoded.roles || decoded.role || [] 
        };

        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Invalid or Expired Token!!" });
    }
}
