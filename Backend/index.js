require("dotenv").config();
const express= require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const userRouter=require("./routes/UserRoutes")
const app=express();

const port=8000

connectDb();
app.use(cors({
  origin: "http://localhost:5173"
}));

// Middleware to parse JSON
app.use(express.json());
app.use("/api/v1/user",userRouter)

app.get('/',(req,res)=>{
      res.send('home')
})
app.listen(port,()=>{
    console.log("server running on" +port)
})