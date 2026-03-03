import { useState } from "react";
import { api } from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    isAdmin: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      return alert("All fields are required");
    }

    try {
      await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.isAdmin ? "admin" : "user",
      });

      alert("Registration successful");

      setForm({
        name: "",
        email: "",
        password: "",
        isAdmin: false,
      });

    } catch (error) {
      alert(error.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div className="page">
      <div className="form-box">

        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Register</h2>

        <form onSubmit={handleSubmit}>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Name</label>
            <input
              className="input"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Email</label>
            <input
              className="input"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {/* Styled Admin Checkbox */}
          <div style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
            gap: "10px"
          }}>
            <input
              type="checkbox"
              checked={form.isAdmin}
              onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
              style={{
                width: "18px",
                height: "18px",
                cursor: "pointer"
              }}
            />
            <label style={{ fontSize: "15px", cursor: "pointer" }}>
              Register as Admin
            </label>
          </div>

          <button className="btn btn-primary" style={{ width: "100%", padding: "10px" }}>
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
