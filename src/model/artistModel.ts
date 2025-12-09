import mongoose, { Document, Schema } from "mongoose";

export interface IArtistProfile extends Document {
    artistId: mongoose.Types.ObjectId;
    name?: string;
    bio?: string;
    profileImage?: string;
    followers: mongoose.Types.ObjectId[]; 
}

const ArtistProfileSchema: Schema<IArtistProfile> = new Schema({
        artistId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        name: { type: String, default: "" },
        bio: { type: String, default: "" },
        profileImage: { type: String, default: "" },
        followers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    },
    { timestamps: true }
);

export const ArtistProfile = mongoose.model<IArtistProfile>("ArtistProfile", ArtistProfileSchema);
