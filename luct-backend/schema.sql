-- ===========================
-- LUCT Reporting System
-- Schema Only (No Sample Data)
-- ===========================

-- Drop old database if it exists
DROP DATABASE IF EXISTS luct_reporting;

-- Create a fresh new database
CREATE DATABASE luct_reporting CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Select the new database
USE luct_reporting;

-- ===========================
-- 1. Users Table
-- ===========================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(150) NOT NULL,
  role ENUM('student','lecturer','prl','pl','admin') NOT NULL DEFAULT 'lecturer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- 2. Faculties Table
-- ===========================
CREATE TABLE IF NOT EXISTS faculties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- 3. Courses Table
-- ===========================
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  code VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);

-- ===========================
-- 4. Classes Table
-- ===========================
CREATE TABLE IF NOT EXISTS classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);

-- ===========================
-- 5. Reports Table
-- ===========================
CREATE TABLE IF NOT EXISTS reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  class_id INT NOT NULL,
  week_of_reporting VARCHAR(20) NOT NULL,
  date_of_lecture DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- ===========================
-- 6. Lecturer Reports Table
-- ===========================
CREATE TABLE IF NOT EXISTS lecturer_reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_id INT NOT NULL,
  topic_covered VARCHAR(255) NOT NULL,
  assignments_given VARCHAR(255),
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE
);
