const mongoose = require("mongoose")
async function connectDb(){
    try {
        await mongoose.connect(process.env.MONGO_URI,{});
        console.log("MongoDb connected")
    } catch (error) {
        console.error("Error connecting",error);
        process.exit(1);
    }
 }
 module.exports=connectDb;