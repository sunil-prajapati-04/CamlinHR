import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    adminId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserSchema"
    },
    empId:{
        type:String,
        default:uuidv4
    },
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        minLength:6,
        required:true
    },
    role:{
        type:String,
        default:"empolyee"
    },
    department:{
        type:String
    },
    salary:{
        type:Number
    }
},{timestamps:true})


userSchema.pre('save', async function(next){
    try {
        const user = this;
        if(!user.isModified('password')){
            return next;
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(user.password,salt);
        user.password = hashPassword;
        next();
    } catch (error) {
        throw next(error);
    }
})

userSchema.methods.comparePassword = async function(userPassword){
    try {
        const isMatch = await bcrypt.compare(userPassword,this.password);
        return isMatch;
    } catch (error) {
        return error;
    }
}

const UserSchema = mongoose.model("UserSchema",userSchema);
export default UserSchema