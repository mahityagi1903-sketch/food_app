import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", password: "", role: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await axios.post("http://localhost:8086/api/auth/register", form);
      setSuccess("Registration successful! Please login.");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError("Registration failed. Try a different username.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "#f0f2f5" }}>
      <div className="card shadow-sm p-4" style={{ width: "100%", maxWidth: "420px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">🍔 FoodApp</h2>
          <p className="text-muted">Register a new account</p>
        </div>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              className="form-control"
              name="name"
              placeholder="Enter username"
              value={form.name}
              onChange={handleChange}
              autoFocus
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Role</label>
            <input
              className="form-control"
              type="text"
              name="role"
              placeholder="Enter role"
              value={form.role}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100 fw-bold">
            Register
          </button>
        </form>
        <div className="mt-3 text-center">
          <span
            style={{ color: "#0d6efd", cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/")}
          >
            Already have an account? Login
          </span>
        </div>
      </div>
    </div>
  );
}
