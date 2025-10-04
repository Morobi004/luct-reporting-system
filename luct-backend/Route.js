const express = require('express');
const router = express.Router();
const db = require('../db');

// Monitoring
router.get('/monitoring/:id', (req, res) => {
  const studentId = req.params.id;
  db.query('SELECT * FROM monitoring WHERE student_id = ?', [studentId], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Rating
router.post('/rating', (req, res) => {
  const { studentId, courseId, rating, comment } = req.body;
  db.query(
    'INSERT INTO ratings (student_id, course_id, rating, comment) VALUES (?, ?, ?, ?)',
    [studentId, courseId, rating, comment],
    (err) => {
      if (err) return res.status(500).json({ error: 'Failed to submit rating' });
      res.status(201).json({ message: 'Rating submitted successfully' });
    }
  );
});

module.exports = router;
