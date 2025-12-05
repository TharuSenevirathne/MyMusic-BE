import mongoose, { Document, Schema } from "mongoose";

export enum Subtype {
    FREE = "free",
    PREMIUM = "premium",
}

export interface ISubscription extends Document {
    user: Schema.Types.ObjectId;
    plan: Subtype[];
    price: number;
    startDate: Date;
    endDate: Date | null;
    isActive: boolean;
}

const SubscriptionSchema = new Schema<ISubscription>({
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        plan: {
            type: [String],
            enum: Object.values(Subtype),
            default: [Subtype.FREE],
        },

        price: {
            type: Number,
            default: 0,
        },

        startDate: {
            type: Date,
            default: Date.now,
        },

        endDate: {
            type: Date,
            default: null,
        },

        isActive: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

export const Subscription = mongoose.model("Subscription", SubscriptionSchema);
