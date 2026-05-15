const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/email");

// Helper to generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// 🔐 REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user && user.isVerified) {
      return res.status(400).json("User already exists");
    }

    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    if (user) {
      // If user exists but not verified, update them
      user.name = name;
      user.password = await bcrypt.hash(password, 10);
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    } else {
      // Hash password
      const hashed = await bcrypt.hash(password, 10);
      user = await User.create({
        name,
        email,
        password: hashed,
        otp,
        otpExpires,
        isVerified: false
      });
    }

    // Send OTP Email
    await sendEmail({
      email: user.email,
      subject: "Your Registration OTP",
      message: `Your OTP for registration is: ${otp}. It expires in 10 minutes.`
    });

    res.json({ message: "OTP sent to email. Please verify.", email: user.email });

  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
};

// 🔐 LOGIN (Step 1: Credentials check and send OTP)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    if (!user.isVerified) {
      return res.status(400).json("Please verify your email first");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json("Invalid credentials");

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    // Send OTP Email
    await sendEmail({
      email: user.email,
      subject: "Your Login OTP",
      message: `Your OTP for login is: ${otp}. It expires in 10 minutes.`
    });

    res.json({ message: "OTP sent to email. Please verify.", email: user.email });

  } catch (err) {
    console.error(err);
    res.status(500).json("Server error");
  }
};

// ✅ VERIFY OTP
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json("Invalid or expired OTP");
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json("Error verifying OTP");
  }
};

// 🔄 RESEND OTP
exports.resendOTP = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;
    await user.save();
    await sendEmail({ email: user.email, subject: "Your New OTP", message: `Your OTP is: ${otp}` });
    res.json("OTP resent!");
  } catch (err) {
    res.status(500).json("Error resending OTP");
  }
};

// 🔑 FORGOT PASSWORD
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found with this email");
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 mins
    await user.save();

    await sendEmail({
      email: user.email,
      subject: "Password Reset OTP",
      message: `Your OTP for password reset is: ${otp}`
    });
    res.json("OTP sent to your email!");
  } catch (err) {
    res.status(500).json("Error sending reset OTP");
  }
};

// 🔄 RESET PASSWORD
exports.resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json("Invalid or expired OTP");
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json("Password reset successfully! You can now log in.");
  } catch (err) {
    res.status(500).json("Error resetting password");
  }
};