const express = require("express");
const router = express.Router();

const Charity = require("../models/Charity");

// ✅ ADD CHARITY (admin)
router.post("/add", async (req, res) => {
  try {
    const { name, description } = req.body;

    const charity = new Charity({
      name,
      description
    });

    await charity.save();

    res.json({ message: "Charity added" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET ALL CHARITIES
router.get("/", async (req, res) => {
  try {
    const charities = await Charity.find();
    res.json(charities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;