import express from "express";          
import dotenv from "dotenv";    
dotenv.config();

const app  = express();
app.listen(8030, ()=>console.log("Server is running on port 8030"));

//database connection
import mongoose from "mongoose";
mongoose.connect(process.env.DB_URL)
.then(()=>console.log("Database connected successfully"))
//11:20 check 
.catch((err)=>console.log("Database connection failed", err.message));

import cookieParser from 'cookie-parser';
import cors from "cors";
app.use(cookieParser());
app.use(cors({
    origin : process.env.DOMAIN,
    credentials : true,
}));

// app level middleware
import morgan from "morgan";
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended:false}));

//app.get("/", (req,res)=>res.json({message:"setup Success"}))

// route level middleware
import userRouter from "./user/user.routes.js";
import TransactionRouter from "./transaction/transaction.routes.js";
import DashboardRouter from "./dashboard/dashboard.routes.js";

// Mount the routers for user, transaction, and dashboard routes to handle respective API requests. Each router will manage its own set of endpoints related to its functionality.
app.use("/api/user",userRouter);
app.use("/api/transaction", TransactionRouter);
app.use("/api/dashboard", DashboardRouter);
 