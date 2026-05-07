import { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter a username.");
      return;
    }

    setError("");

    try {
      // Call backend JWT login API
      const res = await axios.post(
         "http://localhost:8086/api/auth/login",
      form
      );

      // Backend LoginResponse DTO: { token, name, role, userId }
      const { token, name, role, userId } = res.data;

      if (!token) {
        setError("Login failed: No token received from server.");
        toast.error("Login failed: No token received from server.");
        return;
      }

      if (!userId) {
        setError("Login failed: No user ID received from server.");
        toast.error("Login failed: No user ID received from server.");
        return;
      }

      // Save JWT token and user info to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", String(userId));
      if (name) localStorage.setItem("userName", name);

    if (role === "owner" || role === "ROLE_OWNER") {
      localStorage.setItem("ownerId", String(userId));
      localStorage.removeItem("customerId");
      console.log("Saved ownerId to localStorage:", userId);
      toast.success('Login successful!');
      navigate("/owner");
    } else if (role === "customer" || role === "ROLE_CUSTOMER") {
      localStorage.setItem("customerId", String(userId));
      localStorage.removeItem("ownerId");
      console.log("Saved customerId to localStorage:", userId);
      toast.success('Login successful!');
      navigate("/customer");
    } 
    else {
      setError("Invalid role received from server.");
      toast.error('Invalid role received from server.');
    }
  
  }

      catch (err){
        setError("Login failed. Please check your credentials.");
        toast.error('Login failed. Please check your credentials.');
      }

  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f0f2f5" }}
    >
      <div className="card shadow-sm p-4" style={{ width: "100%", maxWidth: "420px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">🍔 FoodApp</h2>
          <p className="text-muted">Login to continue</p>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              className="form-control"
              name="name"
              placeholder="Enter username"
              value={form.name}
              onChange={handleChange}
              autoFocus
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
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold">
            Login
          </button>
        </form>

        <div className="mt-3 p-2 bg-light rounded border">
          <small className="text-muted">
            <strong>Demo credentials:</strong><br />
            👤 <code>owner</code> → Owner Panel<br />
            🛒 <code>customer</code> → Customer View<br />
          </small>
          <div className="mt-3 text-center">
            <span
              style={{ color: "#0d6efd", cursor: "pointer", textDecoration: "underline" }}
              onClick={() => navigate("/register")}
            >
              New user? Register here
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}