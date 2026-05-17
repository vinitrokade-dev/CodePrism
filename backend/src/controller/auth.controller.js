import jwt from "jsonwebtoken";
import User from "../models/user.model";

const generateToken=(userId)=>{
    return jwt.sign({ userId },process.env.JWT_SECRET,{expiresIn:"7d"});
};