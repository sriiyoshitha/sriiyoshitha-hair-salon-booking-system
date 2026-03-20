const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/salonDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ Error:", err));

// ✅ ADD THIS PART
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Server is running");
});

// Start server
app.listen(5000, () => {
    console.log("🔥 Server running on http://localhost:5000");
})