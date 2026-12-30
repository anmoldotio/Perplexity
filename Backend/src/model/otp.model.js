const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      requireed: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    otp: {
      type: String,
      required: true,
    },
  },

  {
    timestamps: true,
  },
);

const otpModel = mongoose.model("otp", otpSchema);
module.exports = otpModel;
