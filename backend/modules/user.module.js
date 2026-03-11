import mongoose  from "mongoose";


const userSchema= new mongoose.Schema({
    firstname:{
        type:String,
        required:true
    },
     lastname:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
          
    },
     password:{
        type:String,
        required:true
    },
    role:{
        type:String,
       enum:['admin','user'],
       default:'user'
    },
    profile:{
        type:String,
    }
     


},{timestamps:true})
export const User=mongoose.model("User",userSchema)