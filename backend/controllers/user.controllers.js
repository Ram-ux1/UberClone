const { validationResult } = require("express-validator")
const userModel = require("../models/user.models")
const userService = require("../services/user.services")
const jwt = require("jsonwebtoken")
const blacklistTokenModel = require("../models/blacklistToken.models")





const registerUser = async(req,res,next)=>{

    const errors = validationResult(req);
    if(!errors){
      return res.status(400).json({errorss: errorss.array()})
    }

    const {fullName,email , password } = req.body

    const existingUser = await userModel.findOne({email})
    if(existingUser){
      return res.status(400).json({message: "User with this email already exists"})
    }

    const hashPassword = await userModel.hashPassword(password)

    const user = await userService.createUser({
      firstName: fullName.firstName,
      lastName:fullName.lastName,
      email,
      password : hashPassword
    })



    const token  = user.generateAuthToken()
    res.status(201).json({token,user})
}


const loginUser = async(req,res,next)=>{
  const errors = validationResult(req)

  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
  }

  const { email , password } = req.body
  const user = await userModel.findOne({email}).select('+password')

  if(!user){
    return res.status(401).json({message: "invalid email or password"})
  }


  const isMatch = await user.comparePassword(password)

  

   if(!isMatch){
    return res.status(401).json({message: "invalid email or password"})
  }

  res.cookie("token", user.generateAuthToken())


  return res.status(200).json({
    message: "Login successful",
    token: user.generateAuthToken(), 
    user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email
    }
});
}

const userProfile = async(req,res,next)=>{
  const user = req.user;  
  res.status(200).json({user});
}

const logoutUser = async(req,res,next)=>{

  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({message: "No token provided"});
  }

  res.clearCookie("token");
  await blacklistTokenModel.create({token});
  return res.status(200).json({message: "logout successful"});
}


module.exports = {registerUser ,loginUser , userProfile , logoutUser  }