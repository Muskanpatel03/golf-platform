const express = require("express");
const router = express.Router();

const Score = require("../models/Score");

// ✅ ADD SCORE (only keep last 5)
router.post("/add", async (req, res) => {
  try {
    const { userId, value } = req.body;

    let userScore = await Score.findOne({ userId });

    if (!userScore) {
      userScore = new Score({ userId, scores: [] });
    }

    // Add new score at beginning
    userScore.scores.unshift({
      value,
      date: new Date()
    });

    // Keep only 5 scores
    if (userScore.scores.length > 5) {
      userScore.scores.pop();
    }

    await userScore.save();

    res.json(userScore);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET USER SCORES
router.get("/:userId", async (req, res) => {
  try {
    const scores = await Score.findOne({ userId: req.params.userId });
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;