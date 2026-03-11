import mongoose from "mongoose";

 const PostSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    subTitle:{
        type:String
    },
    content:{
        type:String,
        required:true
    },
    image:{
        type:String
    },
     comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment"
    }
  ]
 })

 export const Post= mongoose.model("Post",PostSchema)