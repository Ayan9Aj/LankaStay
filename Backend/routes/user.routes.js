
import express from "express";

import {
    login,
    logout,
    signup,
    isAuth
} from "../controllers/user.controller.js";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";

// Create a new router instance for user-related routes
const userRouter = express.Router();

// Signup route
userRouter.post("/signup", signup);

// Login route
userRouter.post("/login", login);

// Check authentication route
userRouter.get("/is-auth", isAuthenticated, isAuth);

// Logout route
userRouter.get("/logout", isAuthenticated, logout);

export default userRouter;
