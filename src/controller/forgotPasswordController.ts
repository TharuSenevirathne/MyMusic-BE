import crypto from "crypto";
import { Request, Response } from "express";
import { User } from "../model/userModel";

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required!" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Email not found!" });
    }

    // generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // token expiry (10 mins)
    const expiryTime = Date.now() + 10 * 60 * 1000;

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(expiryTime);

    await user.save();

    return res.status(200).json({
      message: "Reset token generated!",
      resetToken, 
      expiresAt: expiryTime,
    });

  } catch (error: any) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};
