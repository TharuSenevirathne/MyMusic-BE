 import mongoose, { Document, Schema } from "mongoose"

export interface IMusic extends Document {
    title: string
    artist: string
    album: string
    duration: number
    audioUrl: string
    thumbnailUrl: string
    uploadedBy: Schema.Types.ObjectId
}

const MusicSchema = new mongoose.Schema<IMusic>(
    {
        title: {
            type: String,
            required: true,
        },

        artist: {
            type: String,
            required: true,
        },

        album: {
            type: String,
            default: "",
        },

        duration: {
            type: Number,
            required: true,
        },

        audioUrl: {
            type: String,
            required: true, 
        },

        thumbnailUrl: {
            type: String, 
            required: true,
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    { timestamps: true }
);

export default mongoose.model<IMusic>("Music", MusicSchema);
