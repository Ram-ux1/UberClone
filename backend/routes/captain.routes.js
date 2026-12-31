const express = require('express');
const router = express.Router();
const { registerCaptain , loginCaptain , captainProfile , logoutCaptain} = require('../controllers/captain.controllers');
const { body } = require('express-validator');
const { authMiddlewareCaptain } = require('../middlewares/auth.middlewares');

router.post(
  '/register',
  [
    body('email')
      .isEmail().withMessage('A valid email is required')
      .normalizeEmail(),
    body('fullName.firstName')
      .trim()
      .isLength({ min: 3 }).withMessage('First name must be at least 3 characters long'),
    body('fullName.lastName')
      .trim()
      .isLength({ min: 2 }).withMessage('Last name must be at least 2 characters long'),
    body('password')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('vehicale.color')
      .trim()
      .notEmpty().withMessage('Vehicle color is required'),
    body('vehicale.plateNumber')
      .trim()
      .notEmpty().withMessage('Vehicle plate number is required'),
    body('vehicale.seats')
      .isInt({ min: 1 }).withMessage('Vehicle seats must be at least 1')
      .toInt()
  ], registerCaptain);

  router.post(
    '/login',
    [
      body('email')
        .isEmail().withMessage('A valid email is required')
        .normalizeEmail(),
      body('password')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
    ], loginCaptain);

  router.get('/captainProfile', authMiddlewareCaptain, captainProfile);

  router.post('/logout', authMiddlewareCaptain, logoutCaptain);

module.exports = router;