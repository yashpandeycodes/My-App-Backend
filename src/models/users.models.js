import mongoose, { Mongoose } from "mongoose";
import { Video } from "./videos.models";

const usersSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase: [true,"Keep the username in lowercase only"],
        index : true,
        trim: true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
         type:String,
        required:true,
         
    },
    fullname:{
         type:String,
         required : true,
         trim : true
    },
     refreshToken:{
        type:String,
        default:null
     },
     avatar:{
        type:String
     },
     coverImage:{
        type:String
     },
     watchHistory:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video"
     }

},{
    timestamps:true
})

const Users=mongoose.model("Users",usersSchema)

export {Users}