const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("../utils/jwtSecret");

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: "7d",
  });
};

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields." });
    }

    if (/\s/.test(username)) {
      return res.status(400).json({ message: "Username cannot contain spaces." });
    }

    const trimmedUsername = String(username).trim();
    if (trimmedUsername.length < 3 || trimmedUsername.length > 20 || !/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
      return res.status(400).json({
        message: "Username must be 3-20 characters and contain only letters, numbers, and underscores.",
      });
    }

    const trimmedEmail = String(email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    // Check if user already exists
    const emailExists = await User.findOne({ email: trimmedEmail });
    if (emailExists) {
      return res.status(400).json({ message: "Email is already registered." });
    }

    const usernameExists = await User.findOne({
      username: new RegExp(`^${escapeRegex(trimmedUsername)}$`, "i"),
    });
    if (usernameExists) {
      return res.status(400).json({ message: "Username is already taken." });
    }

    // Create user
    const user = new User({
      username: trimmedUsername,
      email: trimmedEmail,
      password,
    });

    await user.save();

    res.status(201).json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        elo: user.elo,
        winStreak: user.winStreak,
        maxWinStreak: user.maxWinStreak,
        wins: user.wins,
        losses: user.losses,
        totalMatches: user.totalMatches,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error occurred during registration." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }

    const trimmedEmail = String(email).trim();

    // Find User by email or username (case-insensitive)
    const user = await User.findOne({
      $or: [
        { email: trimmedEmail.toLowerCase() },
        { username: new RegExp(`^${escapeRegex(trimmedEmail)}$`, "i") },
      ],
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    res.json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        elo: user.elo,
        winStreak: user.winStreak,
        maxWinStreak: user.maxWinStreak,
        wins: user.wins,
        losses: user.losses,
        totalMatches: user.totalMatches,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error occurred during login." });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("solvedProblems", "title difficulty");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const userObj = typeof user.toObject === "function" ? user.toObject() : { ...user };
    userObj.id = userObj._id;
    res.json(userObj);
  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching profile." });
  }
};
