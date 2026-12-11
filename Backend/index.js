
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import { connectDB } from "./config/connectDB.js";
import userRouter from "./routes/user.routes.js";
import userRouter from "./routes/hotel.routes.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const app = express();

//database connection
connectDB();


// Middlewares
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

// API endpoints
app.get("/", (req, res) => {
    res.send("Hello world from server");
});

app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/hotel", hotelRouter);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
