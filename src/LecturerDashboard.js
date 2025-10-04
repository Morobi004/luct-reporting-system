import React, { useEffect, useState } from 'react';
import axios from 'axios';

const LecturerDashboard = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const token = localStorage.getItem('token');
  const lecturerId = localStorage.getItem('lecturerId'); // ✅ fixed reference

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/lecturer/classes/${lecturerId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setClasses(res.data);
      } catch (err) {
        console.error("❌ Error fetching classes:", err.message);
      }
    };

    if (lecturerId) fetchClasses();
  }, [lecturerId, token]);

  const handleViewStudents = async (classId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/lecturer/class/${classId}/students`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(res.data);
    } catch (err) {
      console.error("❌ Error fetching students:", err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Lecturer Dashboard</h2>

      <h4 className="mt-3">Your Classes</h4>
      {classes.length === 0 ? (
        <p>No classes found.</p>
      ) : (
        <ul className="list-group">
          {classes.map(cls => (
            <li key={cls.id} className="list-group-item d-flex justify-content-between align-items-center">
              {cls.name}
              <button className="btn btn-sm btn-primary" onClick={() => handleViewStudents(cls.id)}>
                View Students
              </button>
            </li>
          ))}
        </ul>
      )}

      {students.length > 0 && (
        <div className="mt-4">
          <h4>Students in Selected Class</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Attendance</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {students.map(stu => (
                <tr key={stu.id}>
                  <td>{stu.name}</td>
                  <td>{stu.attendance_status}</td>
                  <td>{stu.rating || 'Not rated'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LecturerDashboard;
