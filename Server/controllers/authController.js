import User from '../models/User.js';

export const registerUser = async (req,res) => {
    const {userName, password} = req.body;
    try{
        const userExists = await User.findOne({userName: userName});
        if(userExists){
            return res.status(400).json({message: "User already exists"});
        }
        await User.create({userName, password});
        res.status(200).json({message: "User Registered Successfully"});
    }catch(error){
        res.status(500).json({message: "Error in Registering User", error});
    }
}

export const getUsers = async (req, res) => {
    try{

        const users = await User.find();

        res.status(200).json({message:"Registered Users are following",users});

    }catch(error){
        res.status(500).json({message: "Error in Fetching Users", error});
    }
}

export const loginUser = async (req, res)=> {
    try{
        const {userName, password} = req.body;
        const user = await User.findOne({userName: userName, password: password});
        if(user){
            res.status(200).json({message: "Login Successful"});
        }else{
            res.status(401).json({message: "Invalid Credentials"});
        }

    }catch(error){
        res.status(500).json({message: "error"});
    }
}

export const deleteUser = async (req, res) => {
    try{
        const userName = req.body.userName;
        const deletedUser = await User.findOneAndDelete({userName: userName});
        if(deletedUser){
            res.status(200).json({message: "User Deleted Successfully"});
        }else{
            res.status(404).json({message: "User Not Found"});
        }

    }catch(error){
        res.status(500).json({message: "Error in Deleting User", error});
    }
}

export const updateUserPassword = async (req, res) => {
    try{
        const {userName, password, newPassword} = req.body;

        const updatedUser = await User.findOneAndUpdate({userName: userName, password: password}, {password: newPassword});

        if(updatedUser){
            res.status(200).json({message: "Password Updated Successfully"});
        }else{
            res.status(404).json({message: "User Not Found or Incorrect Password"});
        }
    }catch(error){
        res.status(500).json({message: "Error in Updating Password", error});
    }
}