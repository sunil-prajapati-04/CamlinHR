import nodemailer from 'nodemailer';
import { config } from 'dotenv';
config();

export const sendRegEmail = async(toEmail,username)=>{
    try {
        const transporter = nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            }
        });
        
        const mailOptions = {
            from:`CamlinHR ${process.env.EMAIL_USER}`,
            to:toEmail,
            subject:"Registration",
            html:`<h1>Hello ${username},</h1><p><h2>Welcome to CamlinHR</h2></p>`
        }

        await transporter.sendMail(mailOptions);
        console.log("mail sent to:",toEmail);
    } catch (error) {
        console.log("error in sendRegEmail:",error);
        throw error
    }
}

