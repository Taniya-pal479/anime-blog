import {Post} from "../modules/blog.module.js";
import {CommentModel} from "../modules/comment.module.js";

const publicSinel=async(req,res)=>{
    try{

        const postId=req.params.id ;


        const FindPost=await Post.findById(postId).populate({path:"comments",populate:{path:"userId"}})

         if(!FindPost){
       return res.status(404).json({
            success:false,
            message:"Post not found"
        })
    }

     return res.status(200).json({
        success:true,
      posts:FindPost
       })

    }catch(error){
      console.log(error)  

        return res.status(500).json({
        success:false,
        message:"failed to find blog"
       })
    }
}

export {publicSinel}