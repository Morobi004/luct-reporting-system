const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Global request logger (for debugging)
app.use((req, res, next) => {
  console.log(`📡 ${req.method} ${req.url}`);
  next();
});

// Routes
const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/student");
const ratingRoutes = require("./routes/Rating");
const lecturerRoutes = require("./routes/lecturer"); // ✅ Added

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/student", studentRoutes);
app.use("/api/v1/rating", ratingRoutes);
app.use("/api/v1/lecturer", lecturerRoutes); // ✅ Updated path

// Health check
app.get("/", (req, res) => res.send("✅ API is running"));

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
