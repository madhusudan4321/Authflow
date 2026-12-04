import mongoose from 'mongoose'

export async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo DB connected successfully!");
    }catch(error){
        console.log("Mongo DB failed to connect!",error);
        throw error;
    }
}