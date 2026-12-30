const { validationResult } = require("express-validator")
const userModel = require("../models/user.models")
const userService = require("../services/user.services")



const registerUser = async(req,res,next)=>{

    const error = validationResult(req);
    if(!error){
      return res.status(400).json({errors: errors.array()})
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

module.exports = {registerUser}