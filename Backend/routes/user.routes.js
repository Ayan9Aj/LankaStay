import express from "express";
import{login,logout,signup} from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";



const userRouter = express.Router();
userRouter.post("/signup",signup);
userRouter.post("/login",login);
userRouter.get("/is-auth",isAuthenticated,isAuth);
userRouter.post("/logout",isAuthenticated,logout);


export default userRouter;