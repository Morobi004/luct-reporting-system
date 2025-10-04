const express = require("express");
const router = express.Router();

// POST /api/v1/rating
router.post("/", (req, res) => {
  const { studentId, courseId, rating, comment } = req.body;

  // Basic validation
  if (!studentId || !courseId || !rating) {
    return res.status(400).json({ message: "❌ studentId, courseId, and rating are required" });
  }

  // TODO: Save to database later
  console.log("📨 Rating received:", { studentId, courseId, rating, comment });

  res.json({
    message: "✅ Rating submitted successfully",
    data: { studentId, courseId, rating, comment }
  });
});

module.exports = router;
