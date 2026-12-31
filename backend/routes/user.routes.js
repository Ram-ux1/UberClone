const express = require("express");

const router = express.Router();

const { registerUser , loginUser , logoutUser } = require("../controllers/user.controllers");
const { body } = require("express-validator");
const { userProfile } = require("../controllers/user.controllers");
const { authMiddleware } = require("../middlewares/auth.middlewares");

router.post(
  "/register",
  [
    body("email").isEmail().withMessage("Invalid Email"),
    body("fullname.firstName")
      .isLength({ min: 3 })
      .withMessage("First name is should be minimum 3 lengths"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("password should be 6 legth"),
  ],
  registerUser,
);

router.post(
  "/login",
  [ 
    body("email").isEmail().withMessage("Invalid Email"),
    body('password').isLength().withMessage({min:6}).withMessage("password is required")

  ] , loginUser)

  router.get("/userProfile", authMiddleware, userProfile);
  router.post("/logout", authMiddleware, logoutUser);

module.exports = router;
