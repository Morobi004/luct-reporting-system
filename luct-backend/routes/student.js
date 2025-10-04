const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET: Student monitoring data
router.get('/monitoring/:id', async (req, res) => {
  const studentId = req.params.id;
  console.log(`📡 Fetching monitoring data for student ID: ${studentId}`);

  try {
    const [rows] = await db.promise().query(
      "SELECT * FROM monitoring WHERE student_id = ?",
      [studentId]
    );

    res.status(200).json({ data: rows });
  } catch (err) {
    console.error("❌ Monitoring DB error:", err.sqlMessage || err.message);
    res.status(500).json({
      message: "Failed to fetch monitoring data: " + (err.sqlMessage || err.message),
    });
  }
});

// POST: Submit student rating
router.post('/rating', async (req, res) => {
  const { studentId, courseId, rating, comment } = req.body;
  console.log("📨 Received rating payload:", req.body);

  if (!studentId || !courseId || !rating) {
    return res.status(400).json({
      message: "Student ID, course ID, and rating are required",
    });
  }

  try {
    const sql = `
      INSERT INTO ratings (student_id, course_id, rating, comment)
      VALUES (?, ?, ?, ?)
    `;
    await db.promise().query(sql, [
      studentId,
      courseId,
      rating,
      comment || null,
    ]);

    res.status(201).json({ message: "✅ Rating submitted successfully" });
  } catch (err) {
    console.error("❌ Rating DB error:", err.sqlMessage || err.message);
    res.status(500).json({
      message: "Rating failed: " + (err.sqlMessage || err.message),
    });
  }
});

module.exports = router;
