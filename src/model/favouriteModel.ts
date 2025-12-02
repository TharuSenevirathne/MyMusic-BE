import mongoose, { Document, Schema } from "mongoose";

export interface ILike extends Document {
    user: mongoose.Types.ObjectId;
    music: mongoose.Types.ObjectId;
}

const LikeSchema: Schema<ILike> = new Schema({
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        music: { type: Schema.Types.ObjectId, ref: "Music", required: true },
    },
    { timestamps: true }
);

export const Favourite = mongoose.model<ILike>("Like", LikeSchema);
