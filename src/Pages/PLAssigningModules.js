import React, { useState, useEffect } from "react";

export default function PLAssignModules() {
  const [lecturers, setLecturers] = useState([]);
  const [modules, setModules] = useState([]);
  const [selectedLecturer, setSelectedLecturer] = useState("");
  const [selectedModule, setSelectedModule] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/pl/lecturers", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setLecturers(data));

    fetch("http://localhost:5000/api/v1/pl/modules", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setModules(data));
  }, []);

  const handleAssign = () => {
    fetch("http://localhost:5000/api/v1/pl/assign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ lecturerId: selectedLecturer, moduleId: selectedModule }),
    })
      .then((res) => res.json())
      .then(() => alert("✅ Module assigned successfully!"))
      .catch((err) => console.error("Assignment error:", err));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Assign Modules to Lecturers</h2>
      <select value={selectedLecturer} onChange={(e) => setSelectedLecturer(e.target.value)}>
        <option value="">Select Lecturer</option>
        {lecturers.map((l) => (
          <option key={l.id} value={l.id}>{l.name}</option>
        ))}
      </select>

      <select value={selectedModule} onChange={(e) => setSelectedModule(e.target.value)}>
        <option value="">Select Module</option>
        {modules.map((m) => (
          <option key={m.id} value={m.id}>{m.title}</option>
        ))}
      </select>

      <button onClick={handleAssign}>Assign</button>
    </div>
  );
}
