import mongoose from 'mongoose'
import {Post} from './blog.module.js'
import {User} from './user.module.js'


const commmentSchema = new mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required:true
    },
    userId:{
         type:mongoose.Schema.Types.ObjectId,
         ref:"User",
         required:true
    },
    comment:{
        type:String,
    }
})

export const CommentModel=mongoose.model("Comment",commmentSchema)