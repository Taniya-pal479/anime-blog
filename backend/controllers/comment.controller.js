import { CommentModel } from "../modules/comment.module.js";
import { Post } from "../modules/blog.module.js";

const comment=async(req,res)=>{
    try{

        const {postId,userId,comment}=req.body

        const newComment=new CommentModel({
            postId,userId,comment
        })

        await newComment.save();
       const exitsPost=await Post.findById(postId)

       if(!exitsPost){
         return res.status(201).json({
            success:false,
            message:"Post does not exist" 
        })
       }
       
        exitsPost.comments=Array.isArray(exitsPost.comments)? exitsPost.comments:[]
         exitsPost.comments.push(newComment._id)
         await exitsPost.save();
        return res.status(201).json({
            success:true,
            message:"Comment added successfully",
            data:newComment
        })
    } 
    catch(error)
    {
        console.log(error)
        return res.status(500).json({
            success:false,
            message:"Internal server error"
,        })
    }
}

export {comment}