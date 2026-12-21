import mongoose from "mongoose";

const dbConnect=async()=>{
    try{
    const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log(`DB Connected !! DB Host=${connectionInstance.connection.host}`);
}catch(err){
    console.log("Error ",err);
    process.exit(1)
}
}

export default dbConnect;


