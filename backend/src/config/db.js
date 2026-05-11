import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
    // console.log("URL:", process.env.MONGO_DB_URL); 
    try {
        const conn = await mongoose.connect(process.env.MONGO_DB_URL);
        console.log(`MongoDB Connected Successfully ${conn.connection.host}`)
    }
    catch (error) {
        console.log(`Error Message ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;