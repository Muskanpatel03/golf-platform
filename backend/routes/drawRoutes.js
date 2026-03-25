const express = require("express");
const router = express.Router();

const Score = require("../models/Score");

// 🎯 RUN DRAW
router.get("/run", async (req, res) => {
  try {
    const allScores = await Score.find();

    let numbers = [];

    // collect all score values
    allScores.forEach(user => {
      user.scores.forEach(s => numbers.push(s.value));
    });

    if (numbers.length === 0) {
      return res.json({ message: "No scores available" });
    }

    // pick 5 random numbers
    let drawNumbers = [];
    while (drawNumbers.length < 5) {
      let rand = numbers[Math.floor(Math.random() * numbers.length)];
      if (!drawNumbers.includes(rand)) {
        drawNumbers.push(rand);
      }
    }

    res.json({ drawNumbers });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;