
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import { connectDB } from "./config/connectDB.js";
import userRouter from "./routes/user.routes.js";
// import hotelRouter from "./routes/hotel.routes.js";
// import dns from "node:dns";

// // dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const app = express();

// //database connection

connectDB();

// Middlewares
app.use(express.json());
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ],
    credentials: true
}));
app.use(cookieParser());

// // API endpoints
app.get("/", (req, res) => {
    res.send("Hello world from server");
});

// app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
// app.use("/api/hotel", hotelRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// //commented code for testing DNS resolution