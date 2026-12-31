const jwt  = require('jsonwebtoken');
const User = require('../models/user.models');
const { validationResult } = require('express-validator');
const blacklistTokenModel = require('../models/blacklistToken.models');
const captainModel = require('../models/captain.models');

const bcrypt = require('bcrypt');


const authMiddleware = async(req,res,next)=>{
  const token =req.cookies.token || req.headers.authorization?.split(' ')[1];
  if(!token){
    return res.status(401).json({message:"no token provided"});

  }

  const isBlacklisted = await blacklistTokenModel.findOne({token})
  if(isBlacklisted){
    return res.status(401).json({message:"token is blacklisted"})
  }

  try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    const user = await User.findById(decoded._id);
    req.user = user;
     return next();

  }catch(err){
    return res.status(401).json({message:"invaid token"});  
  }


}


const authMiddlewareCaptain = async(req,res,next)=>{

  const token  = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if(!token){
    return res.status(401).json({message:"no token provided"});
  }

  const isBlacklisted = await blacklistTokenModel.findOne({token})
  if(isBlacklisted){
    return res.status(401).json({message:"token is blacklisted"})
  }

  try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    const captain = await captainModel.findById(decoded._id);
    req.captain = captain;
     return next();

  }catch(err){
    return res.status(401).json({message:"invalid token"});

  }
}

module.exports = {authMiddleware, authMiddlewareCaptain}