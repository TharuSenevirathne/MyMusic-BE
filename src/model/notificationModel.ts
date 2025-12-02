import mongoose, { Document, Schema } from "mongoose";

export interface INotification extends Document {
    user: mongoose.Types.ObjectId; 
    message: string;
    read: boolean;
}

const NotificationSchema: Schema<INotification> = new Schema({
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        message: { type: String, required: true },
        read: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const Notification = mongoose.model<INotification>("Notification", NotificationSchema);
