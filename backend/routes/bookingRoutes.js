const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// ✅ POST - Save booking
router.post("/add", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ message: "Booking Saved Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET - Fetch all bookings
router.get("/all", async (req, res) => {
  try {
    const data = await Booking.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;