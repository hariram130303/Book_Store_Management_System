import { useState, useContext } from "react";
import { api } from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import styles from "../styles/Login.module.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      login(res.data.user, res.data.token);
      navigate("/");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className={styles.container}>
      
      {/* === TOP SECTION OUTSIDE CARD === */}
      <div className={styles.iconCircle}>
        <FaSignInAlt size={26} />
      </div>

      <h2 className={styles.title}>Welcome Back</h2>
      <p className={styles.subtitle}>Sign in to your account to continue</p>

      {/* === FORM CARD BELOW === */}
      <div className={styles.card}>
        <form onSubmit={handleSubmit} className={styles.form}>
          
          <label className={styles.label}>Email Address</label>
          <input
            className={styles.input}
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <div className={styles.passwordRow}>
            <label className={styles.label}>Password</label>
            <Link className={styles.forgotLink}>Forgot password?</Link>
          </div>

          <input
            className={styles.input}
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className={styles.loginBtn}>Sign In</button>
        </form>

        <div className={styles.divider}>
          <span>Or continue with demo accounts</span>
        </div>

        <button className={styles.demoBtn}>Admin Demo Account</button>
        <button className={styles.demoBtn}>Customer Demo Account</button>

        <p className={styles.bottomText}>
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
