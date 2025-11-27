import mongoose, { Document, Schema } from "mongoose"

export interface IPlaylist extends Document {
    name: string
    owner: Schema.Types.ObjectId
    songs: Schema.Types.ObjectId[]
    coverImage: string
}

const PlaylistSchema = new mongoose.Schema<IPlaylist>(
    {
        name: {
            type: String,
            required: true,
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        songs: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Music",
            },
        ],

        coverImage: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Playlist", PlaylistSchema);
