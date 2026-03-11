
import {Post} from '../modules/blog.module.js'
import path from 'path'
import fs from 'fs'

const Create=async(req,res)=>{
    try{
       const {title,subTitle,content}=req.body

       if(!title || !content)
       {
        return res.status(400).json({
            success:false,
            message:"Title and content are required"
        })
       }
       const image=req.file? req.file.filename:undefined;
       const newPost=new Post({
        title,subTitle,content,image
       })
       await newPost.save();
       return res.status(200).json({
        success:true,
        message:"Blog created successfully",
        post:newPost
       })
    }catch(error){
       console.log(error)
       return res.status(500).json({
        success:false,
        message:"failed to create blog"
       })
    }
}

const deletePost=async(req,res)=>{
    try{

      const postId=req.params.id
          console.log('deletePost id:', postId) 

         

      const FindPost= await Post.findById(postId)
      if(!FindPost){
        return res.status(404).json({
            success:false,
            message:"Post not found"
        })
      } 
       
      if(FindPost.image)
      {
        const deleteImgFile= path.join("public/images",FindPost.image)
        fs.promises.unlink(deleteImgFile)
        .then(()=>console.log("Image deleted successfully"))
        .catch((err)=>{
          console.log("Error deleting image file:",err)
        })
      }

       await Post.findByIdAndDelete(postId)
      return res.status(200).json({
        success:true,
        message:"Blog Deleted successfully",
        
       })

    }catch(error){
        console.log(error)
          return res.status(500).json({
        success:false,
        message:"failed to create blog"
       })
    }
}

const Findposts=async(req,res)=>{
  try{

    const posts=await Post.find()
     
    if(!posts || posts.length===0){
       return res.status(404).json({
            success:false,
            message:"Post not found"
        })
    }


    return res.status(200).json({
        success:true,
      posts
       })

  }catch(error){
     return res.status(500).json({
        success:false,
        message:"failed to find blog"
       })
  }
}

const updatePost=async(req,res)=>{
  try{
   
    const {title,subTitle,content}=req.body
    const postId=req.params.id
    
    const findpost= await Post.findById(postId)
    
     if(!findpost){
       return res.status(404).json({
            success:false,
            message:"Post not found"
        })
    }
    if(title) findpost.title=title
    if(subTitle) findpost.subTitle=subTitle
    if(content) findpost.content=content
    if(req.file){
      findpost.image=req.file.filename
    }
      await findpost.save();
      return res.status(200).json({
        success:true,
        message:"Blog updated successfully",
        
       })


  }catch(error){
     return res.status(500).json({
        success:false,
        message:"failed to find blog"
       })

  }
}

export {Create,deletePost,Findposts,updatePost}                                   