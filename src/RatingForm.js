import React, { useState, useEffect } from 'react'; 
import axios from 'axios';

const RatingForm = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: '',
    rating: '',
    comment: ''
  });

  const token = localStorage.getItem('token');

  // Auto-fill studentId from localStorage
  useEffect(() => {
    const studentId = localStorage.getItem('studentId');
    if (studentId) {
      setFormData(prev => ({ ...prev, studentId }));
    }
  }, []);

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.studentId || !formData.courseId || !formData.rating) {
      alert("❌ Please fill in Course ID and Rating");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/v1/rating', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('✅ Rating submitted');
      setFormData(prev => ({ ...prev, courseId: '', rating: '', comment: '' }));
    } catch (err) {
      console.error("Rating submit error:", err.response?.data || err.message);
      alert(`❌ Failed to submit rating: ${err.response?.data?.message || err.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <h4>Rate a Course</h4>

      <input
        name="studentId"
        type="text"
        placeholder="Student ID"
        value={formData.studentId}
        readOnly // ✅ auto-filled, not editable
        className="form-control mb-2"
      />

      <input
        name="courseId"
        type="text"
        placeholder="Course ID"
        value={formData.courseId}
        onChange={handleChange}
        required
        className="form-control mb-2"
      />

      <input
        name="rating"
        type="number"
        min="1"
        max="5"
        placeholder="Rating (1–5)"
        value={formData.rating}
        onChange={handleChange}
        required
        className="form-control mb-2"
      />

      <textarea
        name="comment"
        placeholder="Comment"
        value={formData.comment}
        onChange={handleChange}
        className="form-control mb-2"
      />

      <button type="submit" className="btn btn-warning">Submit Rating</button>
    </form>
  );
};

export default RatingForm;
