import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { Users } from "../models/users.models.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const generateAccessAndRefreshToken=async (userId)=>{
    try{
       const user=await Users.findById(userId)
       const accessToken=await user.generateAccessToken()
       const refreshToken=await user.generateRefreshToken()
       user.refreshToken=refreshToken
       await user.save({ validateBeforeSave:false })
       return {accessToken,refreshToken}
    }catch(err){
        throw new ApiError(401,"Some problem in generating refresh and access tokens")
    }
}

const registerUsers=asyncHandler(async(req,res)=>{

    //extracting the datas

    const {username,email,fullname,password}=req.body

    //finding if no fields are empty

    if(
        [fullname,email,username,password].some(fields=>fields?.trim==="" || fields==="")
    )
    return new ApiError(400,"All fields are required")

    //checking if email is valid or not

    if(!email.includes("@"))
        throw new ApiError(400,"Email is not an valid email")

    //finding if user already exist or not
 
    const existingUsername=await Users.findOne({
        username:username
    })
    if(existingUsername)
        throw new ApiError(409,"Username already exist")

     const existingEmail=await Users.findOne({
        email
    })
    if(existingEmail)
        throw new ApiError(409,"Email already exist")

    //Extract path for avatar and CoverImage and will check for avatar

   const avatarLocalPath=req.files?.avatar[0]?.path;

//    const coverImageLoaclPath=req.files?.coverImage[0]?.path;

      let coverImageLoaclPath;
      if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length>0)
        coverImageLoaclPath=req.files.avatar[0].path; 

   if(!avatarLocalPath)
    throw new ApiError(400," Avatar required ")

    const avatar=await uploadOnCloudinary(avatarLocalPath)

    const coverImage=await uploadOnCloudinary(coverImageLoaclPath)

    if(!avatar)
     throw new ApiError(400," Avatar required ")

    //creating the user object in db

    const user=await Users.create({
        email,
        username:username.toLowerCase(),
        password,
        fullname,
        avatar:avatar.url,
        coverImage:coverImage?.url || ""
    })

 
    const createdUser=await Users.findOne({
        _id:user._id
    }).select("-password -refreshToken")

    if(!createdUser)
        throw new ApiError(500,"Some error occured while creating the user")


    return res.status(200).json(
        new ApiResponse(201,"User created successfully",createdUser)
    )


     
})

const loginUsers=asyncHandler(async(req,res)=>{
    
    const {username,email,password}=req.body

    if(!username && !email)
        return new ApiError(400,"Enter either the username or the email")
    if(!password)
        return new ApiError(400,"Please enter the password")

    const user=await Users.findOne({
         $or : [{
          email
        },{
            username
        }]}
    )
    if(!user)
        return new ApiError(404 ,"Invalid credentials")

    const isPasswordValid=await user.isPasswordCorrect(password)

    if(!isPasswordValid)
        return new ApiError(401,"Password incorrect")

    const {accessToken,refreshToken}= await generateAccessAndRefreshToken(user._id)

    const loggedInUser=await Users.findById(user._id).select(" -password -refreshToken ")

    const options={
        httpOnly:true,
        secure:true
    }

    return res.status(200).cookie("accessToken",accessToken,options).cookie("refreshToken",refreshToken,options).json(
        new ApiResponse(201,"User loggedIn successfully",{
            user:loggedInUser,
            refreshToken,accessToken
        })
    )
     

     
})

const logoutUsers=asyncHandler(async(req,res)=>{
     await Users.findByIdAndUpdate(req.user._id,{
        $set:{
            refreshToken:undefined
        }
     },{
        new:true
     })

     const options={
        httpOnly:true,
        secure:true
     }

     return res.status(200).clearCookie("acceptToken",options).clearCookie("refreshToken",options)
     .json(
        new ApiResponse(200,"LogOut Successful",[])
     )


})

export {registerUsers,loginUsers,logoutUsers} 