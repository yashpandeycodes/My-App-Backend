import mongoose, { Mongoose } from "mongoose";
import { Video } from "./videos.models";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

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

usersSchema.pre("save",async function(next){
   if(!this.isModified("password")) return next()
    this.password=bcrypt.hash(this.password,10)
next()
})

usersSchema.methods.isPasswordCorrect=async function(password){
    return await bcrypt.compare(password,this.password)
}

usersSchema.methods.generateAccessToken=async function(){
    return jwt.sign({
        _id:this._id,
        username:this.username,
        email:this.email,
        fullname:this.fullname
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRY
    }
)
}

usersSchema.methods.generateRefreshToken=async function(){
    return jwt.sign({
        _id:this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRY
    }
)
}

const Users=mongoose.model("Users",usersSchema)

export {Users}