
import express from "express";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isOwner } from "../middlewares/isOwner.js";

import {
    registerHotel,
    getOwnerHotels,
    getAllHotels,
    deleteHotel
} from "../controllers/hotel.controller.js";

const hotelRouter = express.Router();

// Register a new hotel
hotelRouter.post("/register", isAuthenticated, isOwner, registerHotel);

// Get owner's hotels
hotelRouter.get("/owner", isAuthenticated, isOwner, getOwnerHotels);

// Get all hotels
hotelRouter.get("/", getAllHotels);

// Delete hotel
hotelRouter.delete("/:hotelId", isAuthenticated, isOwner, deleteHotel);

export default hotelRouter;
