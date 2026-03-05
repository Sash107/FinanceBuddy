const userModel=require("../models/user.model");
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt");


async function signupController(req,res){

    const {username,name,password,email}=req.body;
    if(!name)name=username;

    const doesUserExist=await userModel.findOne({
        $or:[{email},{username}]
    })

    if(doesUserExist){
        return res.status(403).json({
            message:"Username or Email already exists"
        })
    }

    const encryptedPassword=await bcrypt.hash(password,10);

    const user=await userModel.create({
        username,
        email,
        name,
        password:encryptedPassword
    });

    const token=jwt.sign({id:user._id,name:user.name},process.env.JWT_SECRET_KEY,{expiresIn:'3h'})

    res.cookie("token",token);

    return res.status(201).json({
        "message":"user registered successfully",
        user
    })
}

async function loginController(req,res){

    const {email,password}=req.body;

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(401).json({
            message:"Email doesn't exist"
        })
    }
    
    const isMatch=await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(403).json({
            message:"wrong password"
        })
    }

    const token=jwt.sign({id:user._id,name:user.name},process.env.JWT_SECRET_KEY,{expiresIn:'3h'})

    res.cookie("token",token);

    res.status(200).json({
        message:"Login Successful"
    })
}

async function logoutController(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"Logged Out"
    })
}

module.exports={signupController,loginController,logoutController}