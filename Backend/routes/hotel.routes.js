import express from "express";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";

import{isowner} from "../middlewares/isowner.js";
const hotelRouter = express.Router();

hotelRouter.post("/register",isAuthenticated,isowner,registerHotel);
cls
export default hotelRouter;