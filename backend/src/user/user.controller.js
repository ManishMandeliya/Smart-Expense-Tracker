import UserModel from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendMail } from "../utils/mail.js";
import { otpTemplate } from "../utils/otp.template.js";
import { generateOTP } from "../utils/generate.otp.js";
import { forgotPasswordTemplate } from "../utils/forgot-template.js";

//create user
export const createUser = async (req, res) => { 
    try{
          const data = req.body;
          const user = new UserModel(data);
          await user.save();
          res.json(user);
          //console.log(data);
        //   res.json({message : "User created successfully"});
    }catch(err){
        res.status(500).json({message : err.message});
    }
}

//send email with otp for signup
export const sendEmail = async (req, res) => { 
    try{
        const {email} = req.body;
        const OTP = generateOTP();
        const isEmail = await UserModel.findOne({email});
        if(isEmail)
            return res.status(400).json({message : "Email already exists"});
        await sendMail(email,"OTP for SIGNUP", otpTemplate(OTP));
        res.json({
            message : "Email sent successfully",
            otp : OTP,
            success : true
        });
        
    }catch(err){
        res.status(500).json({message : err.message});
    }
}

//create token for user
const createToken = async (user) => {
   const payload = {
    id : user._id,
    username : user.username,
    email : user.email,
    role : user.role
}

  const token = await jwt.sign(payload, process.env.AUTH_SECRET,{expiresIn : "1d"});
  return token;
}

//login user and send token in cookie
export const login = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await UserModel.findOne({email});
        console.log(user);
        if(!user) 
            return res.status(404).json({message : "User not found"});
        if(!user.status) 
            return res.status(404).json({message : "Your account is blocked, please contact admin"});
        const isLoged = await bcrypt.compare(password, user.password);
            if(!isLoged)
                return res.status(401).json({message : "Invalid password"});

            const token = await createToken(user);
            res.cookie('authToken', token, {
               
                // for localhost and online host 
                httpOnly : true,
                secure : process.env.ENVIRONMENT !== "DEV",
                sameSite : process.env.ENVIRONMENT ==="DEV" ? "lax" : "none",
                path : "/",
                domain : undefined,
                maxAge : 86400000,

                //only for local-host
                // maxAge : 24*60*60*1000, //1 day
                // domain: process.env.ENVIRONMENT === "DEV" ? "localhost" : process.env.DOMAIN,
                // secure : process.env.ENVIRONMENT === "DEV" ? false : true,  
                // httpOnly : true
            });
            res.json({message : "Login successful",  authToken: token , role: user.role});

    }catch(err){
        res.status(500).json({message : err.message});
    }   
}

//logout user by clearing cookie
export const logout = async (req, res) => {
    try{
        res.cookie('authToken', null, {
        httpOnly : true,
        secure : process.env.ENVIROMENT !== "DEV",
        sameSite : process.env.ENVIROMENT === "DEV" ? "lax" : "none",
        path : "/",
        domain : undefined,
        maxAge : 0,         
    });
        res.status(200).json({message : "logout success"});

    }catch(err){
        res.status(401).json({message : err.message || "logout failed"});
    }   
}

//when user forgot password send email with otp link
export const forgotPassword = async (req, res) => {
    try{
        const {email} = req.body;
        const user = await UserModel.findOne({email});
        if(!user)
            return res.status(404).json({ message: 'user doesn`t Exists'});

        const token = await jwt.sign({id:user._id},process.env.FORGOT_TOKEN_SECRET,{expiresIn:"15m"});
        const link = `${process.env.DOMAIN}/forgot-password?token=${token}`;
        // console.log(token);
        const sent = await sendMail(email,
            "Expense - Forgot Password ?",
            forgotPasswordTemplate(user.fullname, link));
            
        if(!sent)
            return res.status(424).json({message: 'Email sending failed !'});
        res.json({ message: "please check your email to forgot password."}); 

    }catch(err){
        res.status(500).json({message : err.message});
    }   
}

//verify token for forgot password
export const verifyToken = async (req, res) => {
    try{
        res.json("Verification success");
    }catch(err){
        res.status(500).json({message : err.message});
    }   
}

//change password after forgot password
export const changePassword = async (req, res) => {
    try{
        const {password} = req.body;
        const encrypted = await bcrypt.hash(password.toString(),12);
        await UserModel.findByIdAndUpdate(req.user.id, {password:encrypted});
        res.json("password update successfully");
    }catch(err){
        res.status(500).json({message : err.message});
    }   
}

//get all users for admin
export const getAllUsers = async (req,res) => {
    try{
        const users =  await UserModel
        .find().sort({createdAt : -1});
        res.json(users)
    }catch(err){
        res.status(500).json({
            message : err.message || "Internal server error.",
        })
    }
}

//update status of user by admin
export const updateStatus = async (req,res) => {
    try{
        const {status} = req.body;
        const {id} = req.params;
        const user =  await UserModel.findByIdAndUpdate(id,{status},{new:true});
        if(!user)
            return res.status(404).json({
              message : "User not Found !",
              user
            });
        res.json(user)
    }catch(err){
        res.status(500).json({
            message : err.message || "Internal server error.",
        })
    }
}
