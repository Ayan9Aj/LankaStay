
import express from "express";
import { addRoom, getOwnerRooms, getAllRooms, deleteRoom } from "../controllers/room.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isOwner } from "../middlewares/isOwner.js";
import { upload } from "../config/multer.js";

const roomRouter = express.Router();

// Add a new room (Owner only)
roomRouter.post("/add",isAuthenticated,isOwner,upload.array("images"),addRoom);

// Get rooms registered by the logged-in owner
roomRouter.get("/get", isAuthenticated, isOwner, getOwnerRooms);

// Get all rooms (Public route)
roomRouter.get("/get-all",getAllRooms);

// Delete a room (Owner only)
roomRouter.delete("/delete/:roomId",isAuthenticated,isOwner,deleteRoom);

export default roomRouter;
