import jwtToken from 'jsonwebtoken';
import { config } from "dotenv";
config();

const secrectKey = process.env.SECRETKEY;

//generate of accessToken 
export const genAccessToken  =(payload)=>{
    try {
       const token = jwtToken.sign(payload,secrectKey,{expiresIn:"15min"});
        return token;
    } catch (error) {
        return error;
    }
}

//generate of refreshToken
export const genRefToken  = (payload)=>{
    try {
        const refresToken = jwtToken.sign(payload,secrectKey,{expiresIn:"7d"});
        return refresToken;
    } catch (error) {
        return error ;
    }
}