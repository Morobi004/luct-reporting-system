import React from "react";
import { useNavigate } from "react-router-dom";

export default function PRLDashboard() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <h2>Principal Lecturer Dashboard</h2>
      <div style={grid}>
        <Card title="Courses" onClick={() => navigate("/prl/courses")} />
        <Card title="Reports" onClick={() => navigate("/prl/reports")} />
        <Card title="Monitoring" onClick={() => navigate("/prl/monitoring")} />
        <Card title="Rating" onClick={() => navigate("/prl/rating")} />
        <Card title="Classes" onClick={() => navigate("/prl/classes")} />
      </div>
    </div>
  );
}

function Card({ title, onClick }) {
  return (
    <div style={card} onClick={onClick}>
      {title}
    </div>
  );
}

const container = {
  padding: "40px",
  textAlign: "center",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "20px",
  marginTop: "30px",
};

const card = {
  backgroundColor: "#f0f0f0",
  padding: "20px",
  borderRadius: "10px",
  cursor: "pointer",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
