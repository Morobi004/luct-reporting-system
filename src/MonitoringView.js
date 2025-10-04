import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MonitoringView = () => {
  const [data, setData] = useState([]);
  const studentId = localStorage.getItem("studentId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMonitoring = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/student/monitoring/${studentId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(res.data);
      } catch (err) {
        console.error("Monitoring fetch error:", err);
      }
    };

    fetchMonitoring();
  }, []);

  return (
    <div className="mt-4">
      <h4>Monitoring</h4>
      {data.length === 0 ? (
        <p>No monitoring data available.</p>
      ) : (
        <ul className="list-group">
          {data.map((entry, i) => (
            <li key={i} className="list-group-item">
              Class ID: {entry.class_id}, Status: {entry.attendance_status}, Date: {entry.timestamp}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MonitoringView;
