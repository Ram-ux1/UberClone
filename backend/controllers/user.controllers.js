const { validationResult } = require("express-validator")
const userModel = require("../models/user.models")
const userService = require("../services/user.services")
const jwt = require("jsonwebtoken")




const registerUser = async(req,res,next)=>{

    const errors = validationResult(req);
    if(!errors){
      return res.status(400).json({errorss: errorss.array()})
    }

    const {fullName,email , password } = req.body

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

module.exports = {registerUser ,loginUser }