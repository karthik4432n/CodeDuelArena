const User = require("../models/User");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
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

exports.forgotPassword = async (req, res) => {
  const genericMsg = "If an account with that email exists, a password reset link has been sent.";
  try {
    const { email } = req.body || {};
    const trimmedEmail = String(email || "").trim().toLowerCase();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const user = await User.findOne({ email: trimmedEmail });
    if (!user) {
      return res.json({ message: genericMsg });
    }

    const resetToken = jwt.sign(
      { id: user._id, purpose: "password_reset", v: String(user.password || "").slice(-8) },
      getJwtSecret(),
      { expiresIn: "1h" }
    );

    const smtpHost = (process.env.SMTP_HOST || "").trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = (process.env.SMTP_USER || "").trim();
    const smtpPass = (process.env.SMTP_PASS || "").trim();

    if (smtpHost && smtpUser && smtpPass) {
      const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim();
      const resetUrl = `${clientUrl}/reset-password?token=${encodeURIComponent(resetToken)}`;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || smtpUser,
        to: user.email,
        subject: "CodeDuelArena — Password Reset",
        text: `Reset your CodeDuelArena password (valid for 1 hour): ${resetUrl}`,
      });
    } else {
      console.log("Password reset requested (SMTP not configured; no email sent)");
    }

    res.json({ message: genericMsg });
  } catch (error) {
    console.error("Forgot Password Error:", error.message);
    res.json({ message: genericMsg });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body || {};
    if (!token || !password) {
      return res.status(400).json({ message: "Reset token and new password are required." });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    let decoded;
    try {
      decoded = jwt.verify(String(token).trim(), getJwtSecret());
    } catch {
      return res.status(400).json({ message: "Invalid or expired reset token." });
    }

    if (decoded.purpose !== "password_reset" || !decoded.id) {
      return res.status(400).json({ message: "Invalid reset token." });
    }

    const user = await User.findById(decoded.id);
    if (!user || decoded.v !== String(user.password || "").slice(-8)) {
      return res.status(400).json({ message: "Invalid or already used reset token." });
    }

    user.password = password;
    await user.save();

    res.json({ message: "Password has been reset successfully. You can now sign in." });
  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ message: "Server error occurred while resetting password." });
  }
};
