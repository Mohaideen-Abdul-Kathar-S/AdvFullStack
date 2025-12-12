import mongoose from 'mongoose';
import dotenv from 'dotenv';


export const ConnectDB = async () => {
    try{
        dotenv.config();
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB Connected Successfully");
    }catch(error){
        console.error("MongoDB Connection Error: ",error);
        process.exit(1);
    }
}