const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const moment = require('moment');

// POST: Register a new user (student, lecturer, admin)
router.post('/register', async (req, res) => {
  console.log("📨 Incoming registration:", req.body);

  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields are required, including role" });
  }

  const created_at = moment().format('YYYY-MM-DD HH:mm:ss');

  try {
    const [existing] = await db.promise().query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (name, email, password, user_type, created_at)
      VALUES (?, ?, ?, ?, ?)
    `;
    await db.promise().query(sql, [name, email, hashedPassword, role, created_at]);

    res.status(201).json({ message: "✅ Registration successful" });
  } catch (err) {
    console.error("❌ Registration DB error:", err.sqlMessage || err.message);
    res.status(500).json({ message: "Registration failed: " + (err.sqlMessage || err.message) });
  }
});

// POST: Login
router.post('/login', async (req, res) => {
  console.log("🔐 Login attempt:", req.body.email);

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const [rows] = await db.promise().query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // TODO: Replace with real JWT token later
    const token = "mock-token-" + Date.now();

    res.status(200).json({
      message: "✅ Login successful",
      token,
      role: user.user_type,
      studentId: user.user_type === 'student' ? user.id : null,
      lecturerId: user.user_type === 'lecturer' ? user.id : null,
      adminId: user.user_type === 'admin' ? user.id : null
    });
  } catch (err) {
    console.error("❌ Login DB error:", err.sqlMessage || err.message);
    res.status(500).json({ message: "Login failed: " + (err.sqlMessage || err.message) });
  }
});

module.exports = router;
