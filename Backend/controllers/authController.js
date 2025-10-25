import User from "../models/User.js";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

// Helper function to send verification email
const sendVerificationEmail = async (email, code) => {
  const transporter = nodemailer.createTransport({
    service: "gmail", 
    auth: {
      user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS, 
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Email Verification",
    text: `Your verification code is: ${code}`,
  };

  await transporter.sendMail(mailOptions);
};


export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
  
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered!" });
    }

    //  Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  Generate verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    //  Create user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      isVerified: false,
      verificationCode,
    });

    await newUser.save();

   
    await sendVerificationEmail(email, verificationCode);

    //  Generate JWT token
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    //Set token in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true, 
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    //  Send response
    res.status(201).json({
      message: "User registered successfully! Please verify your email.",
      email,
    });
  } catch (error) {
    console.error("Register User Error:", error);
    res.status(500).json({ message: "Server error. Please try again." });
  }
};
