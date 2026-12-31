const captainModel = require('../models/captain.models');
const captainService = require('../services/captain.services.js');
const { validationResult } = require('express-validator');
const blacklistTokenModel = require('../models/blacklistToken.models');

const registerCaptain = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, password, vehicale } = req.body;

    const existingCaptain = await captainModel.findOne({ email });
    if (existingCaptain) {
      return res.status(409).json({ message: 'Captain with this email already exists' });
    }

    const hashedPassword = await captainModel.hashPassword(password);
    const newCaptain = await captainService.createCaptain({
      fullName,
      email,
      password: hashedPassword,
      vehicale
    });

    const token = newCaptain.generateAuthToken();
    const captainResponse = newCaptain.toJSON();

    return res.status(201).json({ newCaptain: captainResponse, token });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Captain with this email already exists' });
    }
    return next(error);
  }
};

const loginCaptain = async(req,res,next)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
  }

  const {email ,password} = req.body;

  const captain =  await captainModel.findOne({email}).select('+password');
  if(!captain){
    return  res.status(401).json({message: "Invalid email or password "})
  }

  const isMatch = await captain.comparePassword(password);
  if(!isMatch){
    return res.status(401).json({message: "Invalid email or password"})
  }

  res.cookie('token', captain.generateAuthToken())

  return res.status(200).json({message: "Login successful", token: captain.generateAuthToken(), captain: {
    _id: captain._id,
    fullName: captain.fullName,
    email: captain.email,
    vehicale: captain.vehicale,
    status: captain.status
  }})


}

const captainProfile = async (req, res, next)=>{
  const captain = req.captain;
  if(!captain){
    return res.status(404).json({message: "Captain not found"})
  }
  return res.status(200).json({ captain });
}

const logoutCaptain = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(400).json({ message: "No token provided" });
  }

  res.clearCookie('token');
  const blacklistToken = new blacklistTokenModel({ token });
  await blacklistToken.save();
  return res.status(200).json({ message: "Logout successful" });

}

module.exports = {
  registerCaptain , loginCaptain, captainProfile, logoutCaptain
};