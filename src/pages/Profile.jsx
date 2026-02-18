import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import { useTheme } from "../Context/ThemeContext";
import { useToast } from "../Context/ToastContext";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Profile() {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { success, error } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width:900px)");

  const [isEditing, setIsEditing] = useState(false);
  // Initial dummy state, will be overwritten by useEffect
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    country: "",
    role: "",
    registeredAt: ""
  });

  const [editForm, setEditForm] = useState(user);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadUser = () => {
      const loggedUser = JSON.parse(localStorage.getItem("crm_logged_user"));
      if (loggedUser) {
        setUser(loggedUser);
        setEditForm(loggedUser);
      }
    };

    loadUser();

    window.addEventListener("userUpdated", loadUser);
    return () => window.removeEventListener("userUpdated", loadUser);
  }, []);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: ""
  });

  const handleEdit = () => {
    setEditForm(user);
    setErrors({});
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm(user);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (!editForm.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!editForm.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!editForm.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(editForm.email)) {
      newErrors.email = "Email is invalid";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      error("Please fix the errors in the form");
      return;
    }

    // Update local state
    setUser(editForm);
    setIsEditing(false);

    // Update localStorage for logged user
    localStorage.setItem("crm_logged_user", JSON.stringify(editForm));

    // Update crm_users list
    const users = JSON.parse(localStorage.getItem("crm_users")) || [];
    const index = users.findIndex(u => u.email.trim().toLowerCase() === user.email.trim().toLowerCase());
    if (index !== -1) {
      users[index] = editForm;
      localStorage.setItem("crm_users", JSON.stringify(users));
    }

    // Dispatch event for Topbar to update
    window.dispatchEvent(new Event("userUpdated"));

    success("Profile updated successfully");
  };

  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
    // Clear error for field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: null
      });
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value
    });
  };

  const updatePassword = () => {
    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      error("Both fields are required");
      return;
    }

    if (passwordForm.oldPassword !== user.password) {
      error("Incorrect old password");
      return;
    }

    const updatedUser = { ...user, password: passwordForm.newPassword };
    setUser(updatedUser);
    setEditForm(updatedUser);

    // Update crm_users
    // Update crm_users
    const users = JSON.parse(localStorage.getItem("crm_users")) || [];
    const index = users.findIndex(u => u.email.trim().toLowerCase() === user.email.trim().toLowerCase());
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem("crm_users", JSON.stringify(users));
    } else {
      console.error("User not found in crm_users list during password update");
    }

    // Update logged user
    localStorage.setItem("crm_logged_user", JSON.stringify(updatedUser));

    setPasswordForm({ oldPassword: "", newPassword: "" });
    success("Password updated successfully");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Styles based on theme
  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    padding: "30px",
    maxWidth: "1000px",
    margin: "20px auto",
    color: "#333"
  };

  const labelStyle = {
    color: "#6c757d",
    fontSize: "14px",
    marginBottom: "5px",
    display: "block"
  };

  const valueStyle = {
    fontSize: "16px",
    fontWeight: "500",
    color: "#333",
    marginBottom: "20px"
  };

  const inputStyle = (hasError) => ({
    width: "100%",
    padding: "10px 15px",
    borderRadius: "4px",
    border: `1px solid ${hasError ? "#dc2626" : "#dee2e6"}`,
    fontSize: "14px",
    color: "#495057",
    marginBottom: hasError ? "5px" : "20px"
  });

  const errorStyle = {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "0",
    marginBottom: "15px"
  };

  const btnPrimaryStyle = {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "8px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px"
  };

  const btnOutlineStyle = {
    backgroundColor: "white",
    color: "#2563eb",
    border: "1px solid #2563eb",
    padding: "8px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px"
  };

  const btnSecondaryStyle = {
    backgroundColor: "white",
    color: "#2563eb",
    border: "1px solid #dee2e6",
    padding: "8px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "14px",
    marginRight: "10px"
  };

  return (
    <div className="dashboard">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <div style={{ padding: "20px", minHeight: "calc(100vh - 80px)" }}>
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "600", margin: 0 }}>Profile</h2>

              {isEditing ? (
                <div>
                  <button style={btnSecondaryStyle} onClick={handleCancel}>CANCEL</button>
                  <button style={{ ...btnPrimaryStyle, backgroundColor: "#1e40af" }} onClick={handleSave}>SAVE</button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button style={btnOutlineStyle} onClick={handleEdit}>EDIT PROFILE</button>
                  <button style={{ ...btnOutlineStyle, borderColor: "#dc2626", color: "#dc2626" }} onClick={handleLogout}>LOGOUT</button>
                </div>
              )}
            </div>

            {isEditing ? (
              // Edit Mode
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>First Name <span style={{ color: "red" }}>*</span></label>
                  <input
                    type="text"
                    style={inputStyle(!!errors.firstName)}
                    name="firstName"
                    value={editForm.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && <p style={errorStyle}>{errors.firstName}</p>}
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Last Name <span style={{ color: "red" }}>*</span></label>
                  <input
                    type="text"
                    style={inputStyle(!!errors.lastName)}
                    name="lastName"
                    value={editForm.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && <p style={errorStyle}>{errors.lastName}</p>}
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Email <span style={{ color: "red" }}>*</span></label>
                  <input
                    type="text"
                    style={inputStyle(!!errors.email)}
                    name="email"
                    value={editForm.email}
                    onChange={handleChange}
                  />
                  {errors.email && <p style={errorStyle}>{errors.email}</p>}
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Phone</label>
                  <input
                    type="text"
                    style={inputStyle(false)}
                    name="phone"
                    value={editForm.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Company</label>
                  <input
                    type="text"
                    style={inputStyle(false)}
                    name="company"
                    value={editForm.company}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Industry</label>
                  <input
                    type="text"
                    style={inputStyle(false)}
                    name="industry"
                    value={editForm.industry}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label style={labelStyle}>Country</label>
                  <input
                    type="text"
                    style={inputStyle(false)}
                    name="country"
                    value={editForm.country}
                    onChange={handleChange}
                  />
                </div>
              </div>
            ) : (
              // View Mode
              <div className="row">
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>First Name</span>
                  <div style={valueStyle}>{user.firstName}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Last Name</span>
                  <div style={valueStyle}>{user.lastName}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Email</span>
                  <div style={valueStyle}>{user.email}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Phone</span>
                  <div style={valueStyle}>{user.phone}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Company</span>
                  <div style={valueStyle}>{user.company}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Industry</span>
                  <div style={valueStyle}>{user.industry}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Country</span>
                  <div style={valueStyle}>{user.country}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Role</span>
                  <div style={valueStyle}>{user.role || "User"}</div>
                </div>
                <div className="col-md-3 mb-4">
                  <span style={labelStyle}>Registered</span>
                  <div style={valueStyle}>{user.registeredAt || "N/A"}</div>
                </div>
              </div>
            )}

            <div style={{ marginTop: "30px" }}>
              <h5 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "20px" }}>Reset Password</h5>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <input
                    type="password"
                    placeholder="Old Password"
                    style={inputStyle(false)}
                    name="oldPassword"
                    value={passwordForm.oldPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <input
                    type="password"
                    placeholder="New Password"
                    style={inputStyle(false)}
                    name="newPassword"
                    value={passwordForm.newPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
              </div>
              <button style={btnPrimaryStyle} onClick={updatePassword}>UPDATE PASSWORD</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
