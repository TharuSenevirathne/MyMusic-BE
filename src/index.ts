import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import musicRoutes from "./routes/musicRoutes";
import playlistRoutes from "./routes/playListRoutes";
import subscriptionRoute from "./routes/subscriptionRoutes";
import albumRoute from "./routes/albumRoutes";
dotenv.config();

const SERVER_PORT = process.env.SERVER_PORT;
const MONGO_URL = process.env.MONGO_URL as string;

const app = express();

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/music", musicRoutes);
app.use("/api/v1/playlist", playlistRoutes);
app.use("/api/v1/subscription", subscriptionRoute);
app.use("/api/v1/album", albumRoute);


 
app.get("/", (req, res) => {
    res.send("Backend is running!");
});

mongoose.connect(MONGO_URL).then(() => {
    console.log("MongoDB is connected!");
}).catch((err) => {
    console.log(err);
    process.exit(1);
});

app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port ${SERVER_PORT}`);
});

export default app;