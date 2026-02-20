import User from '../models/user.model.js';


export const addEmp = async(req,res)=>{
    try {
        const adminId = req.user.id;
        const user = await User.findById(adminId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin can add empolyee"});
        }
        const {name, email, password, department, salary} = req.body;
        const emp = await User.findOne({email});
        if(emp){
            return res.status(400).json({message:"Employee alreday exists"})
        }
        if(!name || !email || !department || !salary){
            return res.status(401).json({message:"Please provide valid details"})
        }
        if(password.length< 6){
            return res.status(404).json({message:"password must atleast 6 character"});
        }
        const newEmp = new User({
            adminId,
            name,
            email,
            password,
            department,
            salary
        })
        await newEmp.save();
        console.log("empolyee:",newEmp);
        return res.status(200).json({message:"Employee registered sucessfully"})
    } catch (error) {
        console.log("error in addEmp controller",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const getEmp = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin allowed"});
        }
        const employees = await User.find({adminId:userId}).sort({createdAt:-1});
        if(employees.length == 0){
            return res.status(404).json({message:"Employee not found"})
        }
        return res.status(200).json(employees); 
    } catch (error) {
        console.log("error in getEmp controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const filterEmp = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin allowed"});
        }
        const min = req.query.min || 0;
        const max = req.query.max || Infinity;
        const employees = await User.find({adminId:userId, salary:{$gte:min, $lte:max}});
        if(employees.length == 0){
            return res.status(404).json({message:"No employee found"})
        }
        return res.status(200).json(employees);
    } catch (error) {
        console.log("error in filterEmp controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const getEmpById = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin allowed"});
        }
        const empId = req.query.empId;
        const employee = await User.findOne({empId});
        if(!employee){
            return res.status(404).json({message:"No employee found"})
        }
        return res.status(200).json(employee);
    } catch (error) {
        console.log("error in getEmpById controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}

export const updateEmp = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin allowed"});
        }
        const empId = req.query.empId;
        const updatedData = req.body;
        const employee = await User.findOneAndUpdate({empId},updatedData);
        if(!employee){
            return res.status(404).json({message:"No employee found"})
        }
        console.log("updated Enployee:",updatedData);
        return res.status(200).json({message:"Employee updated successfully"})
    } catch (error) {
        console.log("error in updateEmp:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}


export const deleteEmp = async(req,res)=>{
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if(user.role !== "admin"){
            return res.status(501).json({message:"Only admin allowed"});
        }
        const empId = req.query.empId;
        const employee = await User.findOneAndDelete({empId})
        if(!employee){
            return res.status(404).json({message:"No employee found"})
        }
        return res.status(200).json({message:"Employee deleted successfully"});
    } catch (error) {
        console.log("error in deleteEmp controller:",error);
        return res.status(500).json({message:"Internal server error"})
    }
}