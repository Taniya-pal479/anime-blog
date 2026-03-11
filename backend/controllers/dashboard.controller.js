import { Post } from "../modules/blog.module.js";
import { User } from "../modules/user.module.js";
import path from  "path"
import fs from "fs"

const getAllData=async(req,res)=>{
    try{

        const allUser= await User.find();
        const allPost =await Post.find();

        if(!allUser && !allPost)
            return res.status(404).json({
            success:false,
            message:"No data found"
        })

        return res.status(200).json({
            success:true,
            data:{
                users: allUser,
                posts: allPost
            }
        })

    }catch(error)
    {
        console.log(error)
         return res.status(500).json({
        success:false,
        message:"failed to render Dashboard"
       })
    }
}

 

const deleteUser=async(req,res)=>{
    try{

        const deleteById=req.params.id
         const ExitsUser=await User.findById(deleteById)


         if(!ExitsUser)
         {
            return res.status(400).json({
                success:false,
                message:"User id is required"
            })
         }
       if(ExitsUser.role==='admin')
         {
            return res.status(400).json({
                success:false,
                message:"Your Admin account cant be deleted"
            })
         }
         if(ExitsUser.profile)
         {
            const deleteUserProfile= path.join("public/images",ExitsUser.profile)
            fs.promises.unlink(deleteUserProfile) 
            .then(()=>{console.log("User profile deleted successfully")})
            .catch((err)=>{console.log("Error deleting user profile",err)})
         }

         const DeletedUser=await User.findByIdAndDelete(deleteById)
         return res.status(200).json({ success: true, message: "User deleted successfully" });

    }catch(error){
        console.log(error)
         return res.status(500).json({
        success:false,
        message:"failed to render Dashboard"
       })
    }
}
export {getAllData,deleteUser}