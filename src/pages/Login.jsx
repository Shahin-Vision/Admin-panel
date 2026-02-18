import { useState } from "react";
import { loginUser } from "../api/authService";
import { useNavigate, Link } from "react-router-dom";
import "../styles/login.css"

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";

    if (!form.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const res = loginUser(form);

    if (!res.success) {
      setError("Email or password incorrect");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-card p-4" style={{ width: 400 }}>
        <h4 className="text-center mb-3">Log in</h4>

        {error && <div className="alert alert-danger">{error}</div>}

        <label className="form-label">Email <span className="text-danger">*</span></label>
        <input
          type="email"
          className={`form-control auth-input mb-1 ${errors.email ? "is-invalid" : ""}`}
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
        />
        {errors.email && <div className="text-danger small mb-3">{errors.email}</div>}
        {!errors.email && <div className="mb-3"></div>}

        <div className="d-flex justify-content-between">
          <label className="form-label">Password <span className="text-danger">*</span></label>
          <Link to="/forgot-password" className="text-decoration-none">
            Forgot password?
          </Link>
        </div>

        <input
          type="password"
          className={`form-control auth-input mb-1 ${errors.password ? "is-invalid" : ""}`}
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) => {
            setForm({ ...form, password: e.target.value });
            if (errors.password) setErrors({ ...errors, password: "" });
          }}
        />
        {errors.password && <div className="text-danger small mb-3">{errors.password}</div>}
        {!errors.password && <div className="mb-3"></div>}

        <button className="btn auth-btn w-100" onClick={submit}>
          Log in
        </button>

        <p className="text-center mt-3">
          Don’t have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
