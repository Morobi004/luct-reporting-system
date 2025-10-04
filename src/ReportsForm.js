import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Styles
const containerStyle = {
  maxWidth: '600px',
  margin: '40px auto',
  padding: '30px',
  backgroundColor: '#f9f9f9',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #ccc',
};

const buttonStyle = {
  padding: '12px',
  backgroundColor: '#555',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};

const ReportsForm = () => {
  const [form, setForm] = useState({
    facultyName: '',
    className: '',
    weekOfReporting: '',
    courseName: '',
    courseCode: '',
    lecturerName: '',
    studentsPresent: '',
    totalStudents: '45',
    venue: '',
    scheduledTime: '',
    topicTaught: '',
    learningOutcomes: '',
    recommendations: '',
  });

  const token = localStorage.getItem("token");
  const lecturerId = localStorage.getItem("lecturerId");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/v1/lecturer/report", {
        ...form,
        lecturerId,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("✅ Report submitted successfully!");
      console.log("Server response:", res.data);

      setForm({
        facultyName: '',
        className: '',
        weekOfReporting: '',
        courseName: '',
        courseCode: '',
        lecturerName: '',
        studentsPresent: '',
        totalStudents: '45',
        venue: '',
        scheduledTime: '',
        topicTaught: '',
        learningOutcomes: '',
        recommendations: '',
      });
    } catch (err) {
      console.error("❌ Report submission error:", err.message);
      alert("❌ Failed to submit report.");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ marginBottom: '20px' }}>Lecture Report Form</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        {[
          { label: 'Faculty Name', name: 'facultyName' },
          { label: 'Class Name', name: 'className' },
          { label: 'Week of Reporting', name: 'weekOfReporting' },
          { label: 'Course Name', name: 'courseName' },
          { label: 'Course Code', name: 'courseCode' },
          { label: 'Lecturer’s Name', name: 'lecturerName' },
          { label: 'Actual Number of Students Present', name: 'studentsPresent', type: 'number' },
          { label: 'Total Number of Registered Students', name: 'totalStudents', type: 'number', disabled: true },
          { label: 'Venue of the Class', name: 'venue' },
          { label: 'Scheduled Lecture Time', name: 'scheduledTime', type: 'time' },
          { label: 'Topic Taught', name: 'topicTaught' },
          { label: 'Learning Outcomes of the Topic', name: 'learningOutcomes' },
          { label: 'Lecturer’s Recommendations', name: 'recommendations' },
        ].map(({ label, name, type = 'text', disabled = false }) => (
          <div key={name} style={fieldStyle}>
            <label>{label}</label>
            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              disabled={disabled}
              style={inputStyle}
              required={!disabled}
            />
          </div>
        ))}
        <button type="submit" style={buttonStyle}>Submit Report</button>
      </form>
    </div>
  );
};

export default ReportsForm;
