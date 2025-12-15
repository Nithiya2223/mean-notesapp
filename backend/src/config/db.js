import mongoose from "mongoose";

export const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connection made successfully");
    }catch(error){
        console.log(error);
        console.log("Error in connecting to DB");
        process.exit(1) //exit with failure
    }
}