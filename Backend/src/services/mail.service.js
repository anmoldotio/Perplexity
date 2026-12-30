const nodemailer = require("nodemailer");
const config = require("../config/config");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    type: "OAuth2",
    user: config.clientUser,
    clientId: config.clientId,
    clientSecret: config.clientSecret,
    refreshToken: config.googleRefresh,
  },
});

// Verify email connection
transporter.verify((error, success) => {
  if (error) {
    console.error("Email connection error:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

// Send email function
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Moodify" <${config.clientUser}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Email sent successfully:", info.messageId);

    return info;
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};

module.exports = sendEmail;
