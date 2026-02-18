import { useState } from "react";
import { Link } from "react-router-dom";
import { findUserByEmail } from "../api/authService";

export default function ForgotPassword() {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Email is required");
      setType("error");
      return;
    } else if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
      setError("Email is invalid");
      setType("error");
      return;
    }

    const user = findUserByEmail(cleanEmail);

    if (!user) {
      setError("Email not registered");
      setType("error");
    } else {
      setError("");
      setType("success");
      setMessage("Reset link sent successfully. Check your email 📧");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-card p-4" style={{ width: 360 }}>
        <h4 className="text-center mb-3">Forgot Password</h4>

        {type === "success" && message && (
          <div className="alert alert-success">{message}</div>
        )}

        <label className="form-label">Email <span className="text-danger">*</span></label>
        <input
          type="email"
          className={`form-control auth-input mb-1 ${error ? "is-invalid" : ""}`}
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
            setMessage("");
          }}
        />
        {error && <div className="text-danger small mb-3">{error}</div>}
        {!error && <div className="mb-3"></div>}

        <button className="btn auth-btn w-100" onClick={submit}>
          Send Reset Link
        </button>

        <p className="text-center mt-3">
          Back to <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
