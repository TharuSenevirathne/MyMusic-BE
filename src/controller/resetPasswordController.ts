import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { User } from "../model/userModel";

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ message: "Token & new password required!" });
    }

    // find user by token & valid expiry
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() } // token not expired
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token!" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    return res.status(200).json({
      message: "Password reset successful!"
    });

  } catch (error: any) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};
