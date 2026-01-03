import { User } from "../models/User.js";
import jwt from "jsonwebtoken";

// POST /api/users - Create user
export const createUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ username, email, password });

    // generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

   res.status(201).json({
  user: {
    id: user.id,
    username: user.username,
    email: user.email,
  },
  token,
});
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

// GET /api/users - Optional: List all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ["id", "username", "email"] });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { password } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Assign the new plain text password
    // If your User model has the 'beforeSave' hook, it will hash automatically here
    user.password = password;

    await user.save(); 

    res.json({ message: `Password for user ${id} updated and hashed successfully` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update user" });
  }
};