
require("dotenv").config();
require("express-async-errors");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const path = require("path");
const apiRoutes = require("./routes/api");

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "3mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: "draft-7", legacyHeaders: false }));
app.get("/", (_req,res)=>res.json({success:true,message:"Welcome to LearnShare MongoDB API"}));
app.get("/api/health", (_req,res)=>res.json({success:true,message:"LearnShare server is running.",database:mongoose.connection.readyState===1?"connected":"disconnected"}));
app.use("/api", apiRoutes);
app.use((req,res)=>res.status(404).json({success:false,message:"API route not found."}));
app.use((err,req,res,next)=>{
  console.error("API error:",err);
  const status=err.status|| (err.name==="ValidationError"?400:err.name==="CastError"?400:500);
  res.status(status).json({success:false,message:status===500?"Internal server error.":err.message});
});

const PORT=Number(process.env.PORT||5000);
async function start(){
  if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32) throw new Error("Set a JWT_SECRET of at least 32 characters in backend/.env");
  await connectDB();
  app.listen(PORT,()=>console.log(`LearnShare API running at http://localhost:${PORT}`));
}
start().catch(err=>{console.error("Server startup failed:",err.message);process.exit(1);});
