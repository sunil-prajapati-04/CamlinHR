import mongoose from "mongoose";
import { config } from "dotenv";
config();

const mongoDbUrl = process.env.MONGODB_URL;

mongoose.connect(mongoDbUrl);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("database connected successfully");
})

db.on('disconnected',()=>{
    console.log("database disconnected successfully");
})

db.on('error',(error)=>{
    console.log("error in connecting with database",error);
})

export default db;