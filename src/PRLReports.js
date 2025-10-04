import React, { useState, useEffect } from "react";

export default function PRLReports() {
  const [reports, setReports] = useState([]);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    // Fetch reports under PRL's stream
    fetch("http://localhost:5000/api/v1/prl/reports", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Failed to fetch reports:", err));
  }, []);

  const handleFeedbackSubmit = (reportId) => {
    fetch(`http://localhost:5000/api/v1/prl/reports/${reportId}/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ feedback }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("✅ Feedback submitted!");
        setFeedback("");
      })
      .catch((err) => console.error("Feedback error:", err));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Reports from Lecturers</h2>
      {reports.map((report) => (
        <div key={report.id} style={card}>
          <h4>{report.title}</h4>
          <p>{report.content}</p>
          <textarea
            placeholder="Add feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            style={{ width: "100%", marginBottom: "10px" }}
          />
          <button onClick={() => handleFeedbackSubmit(report.id)}>Submit Feedback</button>
        </div>
      ))}
    </div>
  );
}

const card = {
  backgroundColor: "#f9f9f9",
  padding: "20px",
  marginBottom: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
