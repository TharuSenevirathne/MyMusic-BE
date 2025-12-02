import mongoose, { Document, Schema } from "mongoose";

export interface IHistory extends Document {
    user: mongoose.Types.ObjectId;
    music: mongoose.Types.ObjectId;
    playedAt: Date;
}

const HistorySchema: Schema<IHistory> = new Schema({
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        music: { type: Schema.Types.ObjectId, ref: "Music", required: true },
        playedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const History = mongoose.model<IHistory>("History", HistorySchema);
