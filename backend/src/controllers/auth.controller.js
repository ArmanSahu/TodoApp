const userModel = require("../models/user.model");
const {generateToken} = require("../utils/token");

/** 
* - /api/auth/signup
* - /api/auth/signin
**/

async function signup(req,res){
    const {email,username,password} = req.body;
    try{
        const user = await userModel.findOne({email});
        if(user){
            return res.status(409).json({message:"User already exists"});
        }
        await userModel.create({
            email,
            username,
            password
        });
        res.status(201).json({message:"User account created"});
    }catch(error){
        res.status(500).json("Internal server error");     
    }
}

async function signin(req,res){
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message:"Email and password required"});
    }

    try{
        const user = await userModel.findOne({email}).select("+password");
        if(!user){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const result = await user.comparePassword(password);
        if(!result){
            return res.status(401).json({message:"Incorrect credentials"});
        }
        
        const token = generateToken(user);
        res.cookie("token",token,{
            httpOnly: true,
            sameSite: "strict",
            maxAge: 3*24*60*60*1000
        });

        res.status(200).json({
            message:"User signedin successfully",
            token
        });

    }catch(err){
        res.status(500).json("Internal server error");     
    }
}

module.exports = {signup,signin};