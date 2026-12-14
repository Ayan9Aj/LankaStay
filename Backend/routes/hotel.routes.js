import express from "express";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";

import { isOwner } from "../middlewares/isOwner.js";

const hotelRouter = express.Router();

hotelRouter.post("/register",isAuthenticated,isOwner,registerHotel);
export default hotelRouter;j