import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser";
import { User } from "../modules/user.module.js";

const isAdmin=async(req,res,next)=>{
    try{

  const token=req.cookies.token;

  if(!token){
    return res.status(401).json({
        success:false,
        message:"Unauthorized:No token provided"
    })
  }

  const decoded=jwt.verify(token,process.env.JWT_SECRET);
  const FindUser = await User.findById(decoded.userId)

   if(!FindUser){
     return res.status(401).json({
        success:false,
        message:"user not found"
     })
  }

  if(FindUser.role!=="admin"){
    return res.status(403).json({
        success:false,
        message:"Admin access required"
    })
  } 
 
   next()
 

    }catch(error){
           console.error(error);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
,        })
    }
}

const isLogin=async(req,res,next)=>{
  try{

    const token=req.cookies.token;

  if(!token){
    return res.status(401).json({
        success:false,
        message:"Unauthorized:No token provided"
    })
  }

  const decoded=jwt.verify(token,process.env.JWT_SECRET);
  const FindUser = await User.findById(decoded.userId)

   if(!FindUser){
     return res.status(401).json({
        success:false,
        message:"user not found"
     })
  }

   
 
   next()
 


  }catch(error){
    console.log(error)
     return res.status(500).json({
            success:false,
            message:"Internal server error"
,        })
  }
}
export { isAdmin, isLogin }