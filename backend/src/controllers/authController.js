const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function signToken(userId) {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not set in environment variables.");
  }

  return jwt.sign({ userId }, jwtSecret, { expiresIn: "7d" });
}

async function signup(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "username, email and password are required." });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists with this email." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: String(username).trim(),
      email: normalizedEmail,
      password: hashedPassword
    });

    const token = signToken(user._id.toString());
    return res.status(201).json({
      message: "Signup successful.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({ message: "Signup failed.", error: error.message });
  }
}

async function login(req, res) {
  try {
    const { userOrEmail, password } = req.body;

    if (!userOrEmail || !password) {
      return res.status(400).json({ message: "userOrEmail and password are required." });
    }

    const rawIdentity = String(userOrEmail).trim();
    const normalized = rawIdentity.toLowerCase();
    const user = await User.findOne({
      $or: [{ email: normalized }, { username: rawIdentity }]
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = signToken(user._id.toString());
    return res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed.", error: error.message });
  }
}

module.exports = { signup, login };
