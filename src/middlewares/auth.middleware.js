import jwtToken from 'jsonwebtoken';
import { config } from 'dotenv';
config();

const secrectKey = process.env.SECRETKEY;

const jwtAuthMiddelWare = (req,res,next)=>{
    try {
        const cookieToken = req.cookies?.accessToken || req.headers.authorization?.split(" ")[1] ;
        if(!cookieToken){
            return res.status(401).json({message:"Token not found,Please login again"});
        }
        jwtToken.verify(cookieToken,secrectKey,(err,decoded)=>{
            if(err){
                if (err.name === 'TokenExpiredError') {
                    return res.status(401).json({ error: "Token expired, please login again" });
                } else if (err.name === 'JsonWebTokenError') {
                    return res.status(401).json({ error: "Invalid token format" });
                } else {
                    return res.status(401).json({ error: "Token verification failed" });
                }
            }else{
                req.user = decoded;
                next();
            }
        })
    } catch (error) {
        console.log("error in jwtAuthMiddelWare:",error);
        res.status(500).json("unauthorized");
    }
}

export default jwtAuthMiddelWare;