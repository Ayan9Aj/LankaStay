
// import express from "express";

// import { isAuthenticated } from "../middlewares/isAuthenticated.js";
// import { isOwner } from "../middlewares/isOwner.js";
// import { upload } from "../config/multer.js";

// import {
//     registerHotel,
//     getOwnerHotels,
//     getAllHotels,
//     deleteHotel
// } from "../controllers/hotel.controller.js";

// const hotelRouter = express.Router();

// // Register a new hotel (Owner only)
// hotelRouter.post(
//     "/register",
//     isAuthenticated,
//     isOwner,
//     upload.single("image"),
//     registerHotel
// );

// // Get hotels registered by the logged-in owner
// hotelRouter.get(
//     "/get",
//     isAuthenticated,
//     isOwner,
//     getOwnerHotels
// );

// // Get all hotels (Public route)
// hotelRouter.get(
//     "/get-all",
//     getAllHotels
// );

// // Delete a hotel (Owner only)
// hotelRouter.delete(
//     "/delete/:hotelId",
//     isAuthenticated,
//     isOwner,
//     deleteHotel
// );

// export default hotelRouter;
