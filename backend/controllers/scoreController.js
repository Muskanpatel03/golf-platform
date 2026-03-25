const Score = require("../models/Score");

exports.addScore = async (req, res) => {
  const { userId, value } = req.body;

  let userScore = await Score.findOne({ userId });

  if (!userScore) {
    userScore = new Score({ userId, scores: [] });
  }

  userScore.scores.unshift({ value, date: new Date() });

  // Keep only 5 scores
  if (userScore.scores.length > 5) {
    userScore.scores.pop();
  }

  await userScore.save();

  res.json(userScore);
};