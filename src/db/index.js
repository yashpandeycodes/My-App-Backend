import mongoose from "mongoose";

const dbConnect=async()=>{
    const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log(`DB Connected !! DB Host=${connectionInstance.connection.host}`);
}

export default dbConnect;


