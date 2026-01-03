import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"; 
import { User } from "../models/User.js";
import dotenv from "dotenv";

dotenv.config(); // Ensure .env is loaded in this specific file


const generateToken = (user) => {
  // Use the SAME secret used in your authMiddleware.js
  const secret = process.env.JWT_SECRET || "your_fallback_secret";
  
  if (!process.env.JWT_SECRET) {
    console.warn("WARNING: JWT_SECRET is missing. Using fallback for consistency.");
  }

  return jwt.sign(
    { id: user.id, email: user.email },
    secret, 
    { expiresIn: process.env.JWT_EXPIRES_IN || "30d" }
  );
};

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ username, email, password });
    const token = generateToken(user);

    res.status(201).json({ 
      token, 
      user: { id: user.id, username: user.username, email: user.email } 
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // High Quality: Check if validatePassword exists (avoids crashes if model isn't loaded)
    if (typeof user.validatePassword !== 'function') {
        console.error("ERROR: validatePassword method not found on User model.");
        return res.status(500).json({ message: "Internal Server Error: Model mismatch" });
    }

    const isMatch = await user.validatePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Server error during login" });
  }
};