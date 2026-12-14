
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import dns from "node:dns";


import { connectDB } from "./config/connectDB.js";
import userRouter from "./routes/user.routes.js";
import hotelRouter from "./routes/hotel.routes.js";

// Load environment variables
dotenv.config();

// DNS configuration
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

    // Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

// Test API
app.get("/", (req, res) => {
    res.send("Hello world from LankaStay server!");
});

// Static files
app.use("/images", express.static("uploads"));

// API routes
app.use("/api/user", userRouter);
app.use("/api/hotel", hotelRouter);

// Server configuration
const PORT = process.env.PORT || 4000;

// Start server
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


//commented out code for future reference
