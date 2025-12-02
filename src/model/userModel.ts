import mongoose from "mongoose";

export const Role = {
    USER: "user",
    ARTIST: "artist",
    ADMIN: "admin",
};

export interface IUser extends Document {
    _id: mongoose.Schema.Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: string[];
    resetPasswordToken?: string | null;
    resetPasswordExpires?: Date | null;
    subscription?: mongoose.Schema.Types.ObjectId;
    playlists?: mongoose.Schema.Types.ObjectId[];
}

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        password: {
            type: String,
            required: true,
        },

        role: {
            type: [String],
            enum: Role,
            default: [Role.USER],
        },

        resetPasswordToken: {
            type: String,
            default: null,
        },

        resetPasswordExpires: {
            type: Date,
            default: null,
        },

        subscription: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subscription",
            default: null,
        },

        playlists: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Playlist",
            },
        ],
    },
    { timestamps: true }
);

export const User = mongoose.model<IUser>("User", UserSchema);
