import mongoose from "mongoose";
import { config_ENV } from "./config.js";

export const connectDB = async () => {
    try{
        const connetion = await mongoose.connect(config_ENV.MONGO_URI);

        console.log(`MongoDB connected: ${connetion.connection.host}`);
    }catch(error){
        console.log(error.message);
        process.exit(1);
    }
}