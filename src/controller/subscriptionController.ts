import { Response } from "express";
import { Subscription, Subtype } from "../model/subscriptionModel";
import { AuthRequest } from "../middleware/authMiddleware";

export const upgradeSubscription = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.sub;  

        if (!userId) {
            return res.status(401).json({ message: "User not authenticated" });
        }

        const existing = await Subscription.findOne({ user: userId });

        if (existing) {
            existing.plan = [Subtype.PREMIUM];
            existing.price = 999;
            existing.startDate = new Date();
            existing.endDate = null;
            existing.isActive = true;

            await existing.save();

            return res.status(200).json({
                message: "Subscription upgraded",
                data: existing
            });
        }

        const subscription = await Subscription.create({
            user: userId,
            plan: [Subtype.PREMIUM],
            price: 999,
            startDate: new Date(),
            endDate: null,
            isActive: true,
        });

        return res.status(201).json({
            message: "Premium activated",
            data: subscription
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
};


export const cancelSubscription = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.sub;

        const subscription = await Subscription.findOne({ user: userId });

        if (!subscription) {
            return res.status(404).json({ message: "Subscription not found" });
        }

        subscription.plan = [Subtype.FREE];
        subscription.price = 0;
        subscription.endDate = new Date();
        subscription.isActive = false;

        await subscription.save();

        return res.status(200).json({
            message: "Subscription cancelled",
            data: subscription
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
};

export const checkStatus = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.sub;

        const subscription = await Subscription.findOne({ user: userId });

        if (!subscription) {
            return res.status(404).json({ message: "No subscription found" });
        }

        return res.status(200).json({
            message: "Subscription status",
            data: subscription
        });

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
};
