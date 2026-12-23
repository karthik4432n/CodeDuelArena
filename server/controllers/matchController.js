const Match = require("../models/Match");
const User = require("../models/User");

const { getActiveBattlesCount } = require("../socket");

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

exports.getMatches = async (req, res) => {
  try {
    const userId = req.user.id;
    const matches = await Match.find({
      $or: [{ player1: userId }, { player2: userId }],
      status: "completed"
    })
      .sort({ createdAt: -1 })
      .populate("player1", "username elo")
      .populate("player2", "username elo")
      .populate("problem", "title difficulty")
      .populate("winner", "username");

    res.json(matches);
  } catch (error) {
    console.error("Get Matches Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching matches." });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await User.find()
      .select("username elo wins losses winStreak maxWinStreak")
      .sort({ elo: -1 })
      .limit(50);
    res.json(leaderboard);
  } catch (error) {
    console.error("Get Leaderboard Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching leaderboard." });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMatches = await Match.countDocuments({ status: "completed" });
    
    // Aggregate for average rating
    const avgRatingResult = await User.aggregate([
      { $group: { _id: null, avgElo: { $avg: "$elo" } } }
    ]);
    const averageElo = avgRatingResult.length > 0 ? Math.round(avgRatingResult[0].avgElo) : 1000;

    res.json({
      totalUsers,
      totalMatches,
      averageElo,
      activeBattles: getActiveBattlesCount()
    });
  } catch (error) {
    console.error("Get Stats Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching stats." });
  }
};

exports.getPublicProfile = async (req, res) => {
  try {
    const rawUsername = String(req.params.username || "").trim();
    if (!rawUsername) {
      return res.status(400).json({ message: "Username is required." });
    }

    const user = await User.findOne({
      username: new RegExp(`^${escapeRegex(rawUsername)}$`, "i"),
    })
      .select("username elo wins losses totalMatches winStreak maxWinStreak solvedProblems createdAt")
      .populate("solvedProblems", "title difficulty");

    if (!user) {
      return res.status(404).json({ message: "Player not found." });
    }

    const userId = user._id || user.id;
    const recentMatches = await Match.find({
      $or: [{ player1: userId }, { player2: userId }],
      status: "completed",
    })
      .sort({ createdAt: -1 })
      .limit(10)
      .populate("player1", "username elo")
      .populate("player2", "username elo")
      .populate("problem", "title difficulty")
      .populate("winner", "username");

    res.json({
      username: user.username,
      elo: user.elo,
      wins: user.wins,
      losses: user.losses,
      totalMatches: user.totalMatches,
      winStreak: user.winStreak,
      maxWinStreak: user.maxWinStreak,
      solvedCount: (user.solvedProblems || []).length,
      solvedProblems: user.solvedProblems || [],
      createdAt: user.createdAt,
      recentMatches,
    });
  } catch (error) {
    console.error("Get Public Profile Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching public profile." });
  }
};
