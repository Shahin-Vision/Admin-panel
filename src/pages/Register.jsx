import { useState } from "react";
import { registerUser } from "../api/authService";
import { useNavigate, Link } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    password: "",
    confirmPassword: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
    if (!form.password) newErrors.password = "Password is required";
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const res = registerUser(form);

    if (!res.success) {
      setError("This email is already registered. Redirecting to login…");
      setTimeout(() => navigate("/"), 1500);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-card p-5 w-100" style={{ maxWidth: 800 }}>
        <h3 className="text-center mb-3">Register</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={submit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label small fw-medium">First Name <span className="text-danger">*</span></label>
            <input
              className={`form-control auth-input ${errors.firstName ? "is-invalid" : ""}`}
              placeholder="First Name"
              value={form.firstName}
              onChange={(e) => {
                setForm({ ...form, firstName: e.target.value });
                if (errors.firstName) setErrors({ ...errors, firstName: "" });
              }}
            />
            {errors.firstName && <div className="text-danger small">{errors.firstName}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Last Name <span className="text-danger">*</span></label>
            <input
              className={`form-control auth-input ${errors.lastName ? "is-invalid" : ""}`}
              placeholder="Last Name"
              value={form.lastName}
              onChange={(e) => {
                setForm({ ...form, lastName: e.target.value });
                if (errors.lastName) setErrors({ ...errors, lastName: "" });
              }}
            />
            {errors.lastName && <div className="text-danger small">{errors.lastName}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Email <span className="text-danger">*</span></label>
            <input
              type="email"
              className={`form-control auth-input ${errors.email ? "is-invalid" : ""}`}
              placeholder="Email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
            />
            {errors.email && <div className="text-danger small">{errors.email}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Phone</label>
            <input
              className="form-control auth-input"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Company</label>
            <input
              className="form-control auth-input"
              placeholder="Company"
              value={form.company}
              onChange={(e) =>
                setForm({ ...form, company: e.target.value })
              }
            />
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Industry</label>
            <select
              className="form-select auth-input"
              value={form.industry}
              onChange={(e) =>
                setForm({ ...form, industry: e.target.value })
              }
            >
              <option value="">Choose Industry</option>
              <option value="IT">IT</option>
              <option value="Finance">Finance</option>
              <option value="Retail">Retail</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Password <span className="text-danger">*</span></label>
            <input
              type="password"
              className={`form-control auth-input ${errors.password ? "is-invalid" : ""}`}
              placeholder="Password"
              value={form.password}
              onChange={(e) => {
                setForm({ ...form, password: e.target.value });
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
            />
            {errors.password && <div className="text-danger small">{errors.password}</div>}
          </div>

          <div className="col-md-6">
            <label className="form-label small fw-medium">Confirm Password <span className="text-danger">*</span></label>
            <input
              type="password"
              className={`form-control auth-input ${errors.confirmPassword ? "is-invalid" : ""}`}
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(e) => {
                setForm({ ...form, confirmPassword: e.target.value });
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: "" });
              }}
            />
            {errors.confirmPassword && <div className="text-danger small">{errors.confirmPassword}</div>}
          </div>

          <div className="col-md-6">
            <input
              className="form-control auth-input"
              placeholder="Country / Region"
              value={form.country}
              onChange={(e) =>
                setForm({ ...form, country: e.target.value })
              }
            />
          </div>

          <div className="col-12">
            <button className="btn auth-btn w-100 mt-2">
              Register
            </button>
          </div>
        </form>

        <p className="text-center mt-3">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}