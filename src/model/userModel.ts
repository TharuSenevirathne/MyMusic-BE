import mongoose, {Document, Schema} from "mongoose";

export enum Role{
    USER = "user",
    ARTIST = "artist",
    ADMIN = "admin"
}

export enum status{
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    REJECTED = "REJECTED"
}

export interface IUser extends Document{
    _id: mongoose.Types.ObjectId
    name: string
    email: string
    password: string
    role: Role[]
    approval: status
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: [{
        type: String,
        enum: Role,
        default: [Role.USER]
    }],
    approval: {
        type: String,    
        enum: Object.values(status),
        default: status.INACTIVE
    }
})

export const User = mongoose.model<IUser>("User", userSchema)