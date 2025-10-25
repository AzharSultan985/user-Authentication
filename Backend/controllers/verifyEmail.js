// POST /api/verify-email

import User from "../models/User.js";

export const verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;


    if (!email || !code) {
      return res.status(400).json({ message: "Email and code are required." });
    }

  
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    
    if (user.isVerified) {
      return res.status(400).json({ message: "Email is already verified." });
    }

    if (
      user.verificationCode !== code
    
    ) {
      return res.status(400).json({ message: "Invalid or expired code." });
    }

    
    user.isVerified = true;
    user.verificationCode = undefined;
 
    await user.save();

    
    res.status(200).json({ message: "Email verified successfully!" });
  } catch (err) {
    console.error("Email verification error:", err);
    res.status(500).json({ message: "Internal server error." });
  }
};
