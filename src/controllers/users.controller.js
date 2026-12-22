import { asyncHandler } from "../utils/asyncHandler.js";

const registerUsers=asyncHandler((req,res,next)=>{
    res.status(200).json({
        message:"OK"
    })
})

export {registerUsers}