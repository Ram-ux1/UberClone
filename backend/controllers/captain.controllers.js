const captain = require('../models/captain.models');
const captainService = require('../services/captain.services.js');
const { validationResult } = require('express-validator');

const registerCaptain = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, password, vehicale } = req.body;

    const existingCaptain = await captain.findOne({ email });
    if (existingCaptain) {
      return res.status(409).json({ message: 'Captain with this email already exists' });
    }

    const hashedPassword = await captain.hashPassword(password);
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

module.exports = {
  registerCaptain
};