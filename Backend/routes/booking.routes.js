
import express from "express";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isOwner } from "../middlewares/isOwner.js";

import {
    bookRoom,
    checkRoomAvailability,
    getUserBookings,
    getHotelBookings,
} from "../controllers/booking.controller.js";

// Create the booking router
const bookingRouter = express.Router();

// Public route: Check whether a room is available for selected dates
bookingRouter.post("/check-availability", checkRoomAvailability);

// Protected route: Book a room (login required)
bookingRouter.post("/book", isAuthenticated, bookRoom);

// Protected route: Get bookings made by the logged-in user
bookingRouter.get("/user", isAuthenticated, getUserBookings);

// Protected route: Get bookings for hotels owned by the logged-in owner
bookingRouter.get("/hotel", isAuthenticated, isOwner, getHotelBookings);

export default bookingRouter;
