const userModel= require("../models/User")
const bcrypt=require("bcrypt")
const jwt =require("jsonwebtoken")
require("dotenv").config();

const secret_key= process.env.SECRET_KEY


const resigterUser= async(req,res)=>{
    try{
        const{username,email,password}=req.body;
        if(!username || !email ||!password){
            return res.status(400).json({
                message:"required"
            })
        }
        const user= await userModel.findOne({email})
        if(user){
            return res.status(400).json({
                message:"already exist"
            })
        }
        const hashedpass= await bcrypt.hash(password,8)
        const newUser= await userModel.create({username,email,password:hashedpass})
        res.status(200).json({
            message:"user created",
            user:newUser
        })
    }
    catch(error){
        console.log("Error:", error); //shows real reason
        res.status(500).json({
            message: "fail",
            error: error.message, // show error in Postman too
        });
    }
}
const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        if( !email ||!password){
            return res.status(400).json({
                message:"required"
            })
        }
        const user= await userModel.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"don't exist"
            })
        }
        const isMatch= await bcrypt.compare(password,user.password)
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password or username",
            });
        }
        const token=jwt.sign({id:user._id, username:user.username} ,secret_key,{expiresIn:'1d'})
        res.status(200).json({
            message: "Login successful",
            user: user,
            token:token
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            message: "Login failed",
            error: error.message,
        });
    }

}
module.exports={loginUser,resigterUser}