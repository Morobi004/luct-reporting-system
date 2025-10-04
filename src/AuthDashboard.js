import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthDashboard() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (isRegister && !formData.name) {
      setMessage("❌ Name is required");
      return;
    }
    if (!formData.email || !formData.password) {
      setMessage("❌ Email and Password are required");
      return;
    }

    const validRoles = ["student", "lecturer", "admin", "prl", "pl"];
    if (isRegister && !validRoles.includes(formData.role)) {
      setMessage("❌ Invalid role selected");
      return;
    }

    const payload = isRegister
      ? {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }
      : {
          email: formData.email,
          password: formData.password,
        };

    const endpoint = isRegister
      ? "http://localhost:5000/api/v1/auth/register"
      : "http://localhost:5000/api/v1/auth/login";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        if (isRegister) {
          setMessage("✅ Registered successfully! Please login.");
          setIsRegister(false);
          setFormData({ name: "", email: "", password: "", role: "student" });
        } else {
          localStorage.setItem("token", data.token);

          // Store full user object if available
          if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
          } else {
            localStorage.setItem("user", JSON.stringify({ role: data.role }));
          }

          // Role-based navigation
          switch (data.role) {
            case "student":
              localStorage.setItem("studentId", data.studentId);
              navigate("/student-dashboard");
              break;
            case "lecturer":
              localStorage.setItem("lecturerId", data.lecturerId);
              navigate("/lecturer-dashboard/reports");
              break;
            case "admin":
              navigate("/admin-dashboard");
              break;
            case "prl":
              localStorage.setItem("prlId", data.prlId);
              navigate("/principal-dashboard");
              break;
            case "pl":
              localStorage.setItem("plId", data.plId);
              navigate("/program-leader-dashboard");
              break;
            default:
              setMessage("❌ Unknown role. Please contact admin.");
              navigate("/");
          }

          setMessage("✅ Login successful!");
        }
      } else {
        setMessage(`❌ ${data.message || "Something went wrong"}`);
      }
    } catch (err) {
      console.error("Server error:", err);
      setMessage("❌ Server error. Please try again.");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#d9d9d9",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
          width: "350px",
          textAlign: "center",
        }}
      >
        {/* Tabs */}
        <div style={{ display: "flex", marginBottom: "20px" }}>
          <div
            onClick={() => setIsRegister(true)}
            style={{
              flex: 1,
              padding: "10px",
              backgroundColor: isRegister ? "#555" : "#ccc",
              color: "white",
              borderRadius: "8px 0 0 8px",
              cursor: "pointer",
            }}
          >
            Register
          </div>
          <div
            onClick={() => setIsRegister(false)}
            style={{
              flex: 1,
              padding: "10px",
              backgroundColor: !isRegister ? "#555" : "#ccc",
              color: "white",
              borderRadius: "0 8px 8px 0",
              cursor: "pointer",
            }}
          >
            Login
          </div>
        </div>

        {/* Feedback message */}
        {message && (
          <div
            style={{
              marginBottom: "15px",
              padding: "10px",
              borderRadius: "6px",
              backgroundColor: message.startsWith("✅")
                ? "#e0f7e9"
                : "#fbe4e4",
              color: message.startsWith("✅") ? "#2e7d32" : "#b71c1c",
              fontSize: "14px",
            }}
          >
            {message}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          {isRegister && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={inputStyle}
              />
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="admin">Admin</option>
                <option value="prl">Principal Lecturer (PRL)</option>
                <option value="pl">Program Leader (PL)</option>
              </select>
            </>
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <button
            type="submit"
            style={{
              backgroundColor: "#555",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  border: "1px solid #aaa",
  borderRadius: "8px",
};
