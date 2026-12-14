
import express from "express";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isOwner } from "../middlewares/isOwner.js";
import { upload } from "../config/multer.js";

import {
    registerHotel,
    getOwnerHotels,
    getAllHotels,
    deleteHotel
} from "../controllers/hotel.controller.js";

const hotelRouter = express.Router();

// Register hotel
hotelRouter.post(
    "/register",
    isAuthenticated,
    isOwner,
    upload.single("image"),
    registerHotel
);

// Get owner hotels
hotelRouter.get(
    "/get",
    isAuthenticated,
    isOwner,
    getOwnerHotels
);

// Get all hotels
hotelRouter.get(
    "/get-all",
    isAuthenticated,
    isOwner,
    getAllHotels
);

// Delete hotel
hotelRouter.delete(
    "/delete/:hotelId",
    isAuthenticated,
    isOwner,
    deleteHotel
);

export default hotelRouter;
