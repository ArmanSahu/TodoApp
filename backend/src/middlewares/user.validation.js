const {verifyToken} = require("../utils/token");

async function userVerification(req,res,next){
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({message:"Unauthorized access"});
    }
    try{
        const decode =  verifyToken(token);
        req.userId = decode.userId;
        next(); 
    }catch(err){
        return res.status(401).json({message:"Invalid Token",error:err.message});
    }
}

module.exports = userVerification;