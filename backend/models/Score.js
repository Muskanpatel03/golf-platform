const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({
  userId: String,
  scores: [
    {
      value: Number,
      date: Date
    }
  ]
});

module.exports = mongoose.model("Score", scoreSchema);