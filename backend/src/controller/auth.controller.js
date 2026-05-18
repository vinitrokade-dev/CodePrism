import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const generateToken=(userId)=>{
    return jwt.sign({ userId },process.env.JWT_SECRET,{expiresIn:"7d"});
};

//POST/auth/signup

export const signup=async(req,res)=>{
    try{
        const{name,email,password}=req.body

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All field are required"
            });
        }
        if(password.length<8){
            return res.status(400).json({
                success:false,
                message:"Password credentials should be greater than 8"
            });
        }
         const existingUser=await User.findOne({
            email
        });
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"user already existed"
            });
        }
        //password is hashed inside user model (pre-saved hook)
        const user=await User.create({
            name,
            email,
            password
        });
        const token=generateToken(user._id)
        
        return res.status(201).json({
            success:true,
            message:"Account created successfully",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            },
        });
        }
        catch(error){
    console.error("Signup Error",error);
    return res.status(501).json({
    success:false,
    message:"Server Error"
        });
    };
};

//POST/auth/login

export const login=async(req,res)=>{
    try{
        const{email,password}=req.body;

    if( !email|| !password){
        return res.status(400).json({
            success:false,
            message:"email and password are required"
        });
    }
    const user=await user.findOne({email})
    if(!user){
        return res.status(401).json({
            success:false,
            message:"Enter the correct the eamil and password"
        });
    }
    const isMatch=await user.comparePassword(password);
    if(!isMatch){
        return res.status(401).json({
            success:false,
            message:"Enter the correct the email and password"
        })
    }
    const token=generateToken(user._id);
    return res.status(201).json({
        success:true,
        message:"User login Successfull",
        token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        },
    });
    }catch(error){
        console.error("Login Error",error);
        return res.status(501).json({
            success:false,
            message:"Server error"
        })
    }
}