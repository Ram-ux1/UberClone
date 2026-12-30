const express = require("express");

const router = express.Router();

const { registerUser } = require("../controllers/user.controllers");
const { body } = require("express-validator");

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

module.exports = router;
