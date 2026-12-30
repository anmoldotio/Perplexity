const express = require("express");
const {
  register,
  otpVerified,
  login,
  getMe,
} = require("../controllers/auth.controller");
const {
  registerValidation,
  loginValidataion,
} = require("../middleware/auth.validator");

const authUser = require("../middleware/auth.middleware");

const authRoute = express.Router();

authRoute.post("/register", registerValidation, register);
authRoute.post("/login", loginValidataion, login);
authRoute.get("/get-me", authUser, getMe);
authRoute.post("/otp-verification", authUser, otpVerified);

module.exports = authRoute;
