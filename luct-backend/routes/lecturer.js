const express = require('express');
const router = express.Router();
const db = require('../config/db'); // ✅ Correct path

router.post('/report', async (req, res) => {
  console.log("📨 Incoming report:", req.body);

  const {
    facultyName = '',
    className = '',
    weekOfReporting = '',
    courseName = '',
    courseCode = '',
    lecturerName = '',
    studentsPresent = 0,
    totalStudents = 0,
    venue = '',
    scheduledTime = '',
    topicTaught = '',
    learningOutcomes = '',
    recommendations = '',
    lecturerId
  } = req.body;

  if (!lecturerId || !courseName || !topicTaught) {
    console.warn("⚠️ Missing required fields:", { lecturerId, courseName, topicTaught });
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const sql = `
      INSERT INTO lecturer_reports (
        faculty_name, class_name, week_of_reporting,
        course_name, course_code, lecturer_name,
        students_present, total_students, venue,
        scheduled_time, topic_covered, assignments_given,
        remarks, lecturer_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      facultyName.trim(),
      className.trim(),
      weekOfReporting.trim(),
      courseName.trim(),
      courseCode.trim(),
      lecturerName.trim(),
      parseInt(studentsPresent),
      parseInt(totalStudents),
      venue.trim(),
      scheduledTime.trim(),
      topicTaught.trim(),         // maps to topic_covered
      learningOutcomes.trim(),    // maps to assignments_given
      recommendations.trim(),     // maps to remarks
      parseInt(lecturerId)
    ];

    const [result] = await db.promise().query(sql, values);

    console.log("✅ Report inserted with ID:", result.insertId);
    res.status(201).json({ message: "✅ Report saved successfully", reportId: result.insertId });
  } catch (err) {
    console.error("❌ DB error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
