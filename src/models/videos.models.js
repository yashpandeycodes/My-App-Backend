import mongoose from "mongoose";
import { Users } from "./users.models";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema=new mongoose.Schema({
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    },
    title:{
        type: String,
        required: [true,`Please enter the title`],
    },
    videoFile:{
        type:String,
        required: true
    },
    views:{
          type:Number,
          default: 0
    },
    likes:{
        type: Number,
        default: 0
    },
    thumbnail:{
        type: String,
        required: true
    },
    description:{
          type: String,
        required: [true,`Please enter the description`],
    },
    duration:{
        type:Number,
        required:true
    },
    isPublished:{
        type: Boolean,
        default: true
    }
},{
    timestamps:true
})


videoSchema.plugin(mongooseAggregatePaginate)

export const Video = mongoose.model("Video",videoSchema)