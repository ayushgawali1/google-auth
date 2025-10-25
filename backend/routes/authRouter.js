import express from "express";
import { googleLogin } from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.get('/test',(req,res) =>{
    res.send("test pass");
});

authRouter.get('/alpha',googleLogin);


export default authRouter