import mongoose from "mongoose"

export async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully!");
    }catch(error){
        console.log("MongoDB CONNECTION FAILED!",error);
        throw error;
    }
}