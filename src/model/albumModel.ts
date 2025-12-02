import mongoose, { Document, Schema } from "mongoose";

export interface IAlbum extends Document {
    title: string;
    artist: mongoose.Types.ObjectId; 
    coverImage: string;
    releaseDate: Date;
    songs: mongoose.Types.ObjectId[]; 
}

const AlbumSchema: Schema<IAlbum> = new Schema({
        title: { type: String, required: true },
        artist: { type: Schema.Types.ObjectId, ref: "ArtistProfile", required: true },
        coverImage: { type: String, required: true },
        releaseDate: { type: Date, default: Date.now },
        songs: [{ type: Schema.Types.ObjectId, ref: "Music" }],
    },
    { timestamps: true }
);

export const Album = mongoose.model<IAlbum>("Album", AlbumSchema);
