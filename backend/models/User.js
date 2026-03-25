const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  isAdmin: { type: Boolean, default: false },
  subscription: { type: String, default: "ACTIVE" },
  charity: String
});

module.exports = mongoose.model("User", userSchema);