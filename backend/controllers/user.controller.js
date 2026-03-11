import {User} from "../modules/user.module.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser" 
 
  const Register=async(req,res)=>{
    try{

         const {firstname,lastname,email,password}=req.body
         if(!firstname || !lastname || !email || !password )
            return res.status(400).json({
        success:false,
        message:"all feilds are required"
    })
    /*const eamilRegix="^(?=.{1,254}$)(?=.{1,64}@)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$"
       if(!eamilRegix.test(email))
       {return res.status(400).json({
        success:false,
        message:"Invalid email"
    })}*/

    const uniqueEmail=await User.findOne({email:email})
    if(uniqueEmail){
        return res.status(303).json({
        success:false,
        message:"Email is already exist"
    })}

    const emailRegix=/^(?=.{1,254}$)(?=.{1,64}@)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
    if(!emailRegix.test(email))
    {
        return res.status(400).json({
            success:false,
            message:"Invalid email address"
        })
    }


    const passHashed= await bcrypt.hash(password,10);
    const profile=req.file? req.file.filename:undefined;
     
     
    

  const NewUser=await User.create({
    firstname,lastname,email,password:passHashed,profile:profile 

    })
      
    
    await NewUser.save()
    return res.status(200).json({
        success:true,
        message:"User Registered Successfully",
        user:NewUser
    })


     
    }catch(error){
        console.log(error)
        return res.status(500).json({
            success:false,
            message:"failed to register"
        })
    }
}

  const login=async(req,res)=>{
    try{

        const {email,password}=req.body
        if(!email || !password)
        {
            return res.status(400).json({
                success:false,
                message:"All fields are required"

            })
        }

        const user=await User.findOne({email:email})
        if(!user)
        {
            return res.status(400).json({
                success:false,
                message:"user not found"

            }) 
        }

        const isAvail=await bcrypt.compare(password,user.password)
        if(!isAvail)
        {
            return res.status(400).json({
                success:false,
                message:"Invalid credentials"

            }) 
        }
       const token=jwt.sign({userId:user._id,role:user.role},process.env.JWT_SECRET);
       res.cookie("token",token,{
        httpOnly:true,
        secure:false,
        maxAge:3*24*60*60*1000
       })
        return res.status(200).json({
            success:true,
            message:"login successful",
          User:user, 
          token:token
           
        } )

    }catch(error){

        return res.status(500).json({
            success:false,
            message:"Internal server error"
,        })
    }

}


const logout=async(req,res)=>{
    try{

        res.clearCookie("token")
        return res.status(200).json({
            success:true,
            message:"logout successful"
,        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
,        })

        
    }
}

export{Register,login,logout}
 