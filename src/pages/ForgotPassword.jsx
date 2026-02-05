import { useState } from "react";
import { Link } from "react-router-dom";
import { findUserByEmail } from "../api/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setType("error");
      setMessage("Please enter your email");
      return;
    }

    const user = findUserByEmail(cleanEmail);

    if (!user) {
      setType("error");
      setMessage("Email not registered");
    } else {
      setType("success");
      setMessage("Reset link sent successfully. Check your email 📧");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-card p-4" style={{ width: 360 }}>
        <h4 className="text-center mb-3">Forgot Password</h4>

        {message && (
          <div
            className={`alert ${
              type === "success" ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        <input
          type="email"
          className="form-control auth-input mb-3"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
        />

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
