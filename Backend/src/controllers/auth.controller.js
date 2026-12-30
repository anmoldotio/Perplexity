const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const config = require("../config/config");
const JWT = require("jsonwebtoken");
const { token } = require("morgan");
const sendEmail = require("../services/mail.service");
const { generateOtp, getOtpHtml } = require("../utils/utils");
const otpModel = require("../model/otp.model");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const already = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (already) {
      return res.status(409).json({
        msg: "Username or email already exists",
        success: false,
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
      isVerified: false,
    });

    const token = JWT.sign(
      {
        id: user._id,
        email: user.email,
      },
      config.JWT,
    );

    const otp = generateOtp();

    const hashOtp = await bcrypt.hash(otp, 10);

    await otpModel.create({
      email,
      user: user._id,
      otp: hashOtp,
    });

    const html = getOtpHtml(otp);

    await sendEmail(email, "OTP Verification", `Your OTP is ${otp}`, html);

    res.cookie("userToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60 * 1000,
    });
    return res.status(201).json({
      msg: "OTP sent successfully. Please verify your email.",
      success: true,
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      msg: "Registration failed",
      success: false,
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(404).json({
      msg: " user not found",
      success: false,
    });
  }

  const hash = await bcrypt.hash(password, 10);
  const isValidPass = bcrypt.compare(hash, user.password);

  if (!isValidPass) {
    return res.status(409).json({
      msg: "inValid Password",
      success: false,
    });
  }

  const token = JWT.sign(
    {
      Id: user._id,
    },
    config.JWT,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token);
  res.status(201).json({
    msg: "login successfully",
    success: true,
    user: {
      id: user._id,
      name: user.username,
      email: user.email,
    },
  });
};

const getMe = async (req, res) => {
  const userId = req.user.id;

  const user = await userModel.findOne(userId);

  if (!user) {
    return res.status(404).json({
      msg: "user not found",
      success: false,
    });
  }

  res.status(200).json({
    msg: "user fetched successfully",
    success: true,
    user,
  });
};

const otpVerified = async (req, res) => {
  try {
    const { otp } = req.body;

    const userId = req.user.id;

    if (!otp) {
      return res.status(400).json({
        msg: "Please enter OTP",
        success: false,
      });
    }

    const otpRecord = await otpModel.findOne({
      user: userId,
    });

    if (!otpRecord) {
      return res.status(400).json({
        msg: "OTP not found or expired",
        success: false,
      });
    }

    const isMatch = await bcrypt.compare(String(otp), otpRecord.otp);

    if (!isMatch) {
      return res.status(400).json({
        msg: "Invalid OTP",
        success: false,
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        msg: "User not found",
        success: false,
      });
    }

    user.isVerified = true;
    await user.save();

    await otpModel.deleteOne({
      _id: otpRecord._id,
    });

    return res.status(200).json({
      msg: "Registration successfully completed",
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      msg: "Internal server error",
      success: false,
    });
  }
};
module.exports = { register, login, getMe, otpVerified };
