import User from '../models/user.model.js';
import {genAccessToken , genRefToken} from '../lib/jwt.js';
import jwtToken from 'jsonwebtoken';
import redisClient from '../lib/redis.js';
import {config} from 'dotenv';
import { sendRegEmail } from '../lib/email.js';
config();

const secrectKey = process.env.SECRETKEY;

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});

        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({message:"invaild email or password"});
        }
        const payload = {
            username:user.name,
            id:user.id
        }
        //accessToken 
        const accToken = genAccessToken(payload);
        res.cookie("accessToken",accToken,{
            httpOnly: true,                
            secure: false,                  
            sameSite: "strict",            
            maxAge: 15 * 60 * 1000 //expires in 15 min
        })

        //Refresh Token
        const refresToken  = genRefToken(payload);
        res.cookie("refreshToken",refresToken,{
            httpOnly: true,                
            secure: false,                  
            sameSite: "strict",            
            maxAge: 7 * 24 * 60 * 60 * 1000 //expires in 7 day
        })
        await redisClient.set(`refreshToken:${user.id}`,refresToken,{PX:7 * 24 * 60 * 60 * 1000});

        if(user.role == "empolyee"){
            sendRegEmail(email,user.name);
        }
        console.log("cookie token is:",accToken);
        return res.status(200).json({message:"Login successfully",Token:accToken})
    } catch (error) {
        console.log("error in login controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const refreshAuth = async(req,res)=>{
    try {
        const refreshToken  = req.cookies?.refreshToken;
        if(!refreshToken){
            return res.status(401).json({message:"Token expires,Please Login Again"});
        }
        const decoded = jwtToken.verify(refreshToken,secrectKey);
        
        const storedToken = await redisClient.get(`refreshToken:${decoded.id}`)
        
        if(storedToken !== refreshToken){
            return res.status(401).json({message:"Invalid session"})
        }

        const payload = {
            id:decoded.id,
            username:decoded.name
        }

        const newAccessToken = genAccessToken(payload);
        res.cookie("accessToken",newAccessToken,{
            httpOnly: true,                
            secure: false,                  
            sameSite: "strict",            
            maxAge: 15 * 60 * 1000 //expires in 15 min
        })
        return res.status(200).json({message:"new access Token generated"});
    } catch (error) {
        console.log("error in refreshAuth controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const myProfile = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");
        return res.status(200).json(user);
    } catch (error) {
        console.log("error in myProfile controller",error);
        return res.status(505).json({message:"Internal server error"})
    }
}

export const logout = async(req,res)=>{
    try {
        const refreshToken  = req.cookies?.refreshToken;
        if(!refreshToken){
            return res.status(401).json({message:"Token expires,Please Login Again"});
        }
        const decoded = jwtToken.verify(refreshToken,secrectKey);
        res.clearCookie('accessToken',{
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })
        await redisClient.del(`refreshToken:${decoded._id}`);
        res.status(200).json("Logout sucessfully");
    } catch (error) {
        console.log("error in logout controller:",error);
        res.status(404).json("Internal server error");
    }
}
