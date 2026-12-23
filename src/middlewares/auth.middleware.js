import { ApiError } from "../utils/ApiErrors";
import { asyncHandler } from "../utils/asyncHandler";
import jwt from "jsonwebtoken"
import { Users } from "../models/users.models.js";


export const authCheck=asyncHandler(async(req,res,next)=>{
    try {
        const accessToken=req.cookies?.accessToken || req.header("Authorization").replace("Bearer ","")
        if(!accessToken)
            return new ApiError(401,"User is not loggedIn")
    
        const decodedToken=jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET)
    
       const user=await Users.findById(decodedToken._id).select("-password -refreshToken")
    
       if(!user)
        return new ApiError(404,"User does not exist with the given token")
    
        req.user=user
        next()
    } catch (error) {
        throw new ApiError(500,error.message || "Error in auth middleware")
    }
})