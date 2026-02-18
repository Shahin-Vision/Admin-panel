import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";
import { useNotifications } from "../Context/NotificationContext";
import "../styles/topbar.css";

export default function Topbar({ onMenuClick }) {
  const [user, setUser] = useState({
    name: "User",
    email: "",
    role: "Admin",
    registeredAt: "",
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("crm_logged_user"));
    if (loggedUser) {
      setUser({
        name: `${loggedUser.firstName} ${loggedUser.lastName}`,
        email: loggedUser.email,
        role: loggedUser.role || "Admin",
        registeredAt: loggedUser.registeredAt || "N/A",
      });
    }
  }, []);

  const firstLetter = user.name.charAt(0).toUpperCase();
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } = useNotifications();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen for user updates from Profile page
  useEffect(() => {
    const updateUser = () => {
      const loggedUser = JSON.parse(localStorage.getItem("crm_logged_user"));
      if (loggedUser) {
        setUser({
          name: `${loggedUser.firstName} ${loggedUser.lastName}`,
          email: loggedUser.email,
          role: loggedUser.role || "Admin",
          registeredAt: loggedUser.registeredAt || "N/A",
        });
      }
    };

    window.addEventListener("userUpdated", updateUser);
    return () => window.removeEventListener("userUpdated", updateUser);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getIcon = (type) => {
    switch (type) {
      case "success": return "bi-check-circle-fill text-success";
      case "error": return "bi-x-circle-fill text-danger";
      case "warning": return "bi-exclamation-triangle-fill text-warning";
      default: return "bi-info-circle-fill text-primary";
    }
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <i className="bi bi-list"></i>
        </button>
      </div>
      <h4 className="brand">CRM</h4>

      <div className="topbar-right">
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input placeholder="Search" />
        </div>

        <button
          className="theme-toggle-btn"
          onClick={(e) => toggleTheme(e)}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <i className={`bi ${isDark ? "bi-sun-fill" : "bi-moon-fill"}`}></i>
        </button>

        <div className="notification-wrapper" ref={notifRef}>
          <button
            className="icon-btn"
            onClick={() => setNotifOpen(!notifOpen)}
            style={{ position: "relative" }}
          >
            <i className="bi bi-bell"></i>
            {unreadCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  color: "#fff",
                  fontSize: "10px",
                  fontWeight: "600",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 4px rgba(239, 68, 68, 0.4)"
                }}
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              className="notification-dropdown"
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                marginTop: "8px",
                width: "360px",
                maxHeight: "450px",
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                overflow: "hidden",
                zIndex: 1000,
                animation: "slideDown 0.2s ease"
              }}
            >
              <div
                style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #e5e7eb",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#fff"
                }}
              >
                <h6 style={{ margin: 0, fontWeight: "600" }}>
                  <i className="bi bi-bell me-2"></i>
                  Notifications
                  {unreadCount > 0 && (
                    <span
                      className="badge ms-2"
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        fontSize: "11px"
                      }}
                    >
                      {unreadCount} new
                    </span>
                  )}
                </h6>
                <div className="d-flex gap-2">
                  {unreadCount > 0 && (
                    <button
                      className="btn btn-sm"
                      onClick={markAllAsRead}
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        color: "#fff",
                        border: "none",
                        fontSize: "11px",
                        padding: "4px 10px",
                        borderRadius: "6px"
                      }}
                    >
                      Mark all read
                    </button>
                  )}
                </div>
              </div>

              <div style={{ maxHeight: "340px", overflowY: "auto" }}>
                {notifications.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-bell-slash text-muted" style={{ fontSize: "40px" }}></i>
                    <p className="text-muted mt-2 mb-0">No notifications yet</p>
                  </div>
                ) : (
                  notifications.slice(0, 20).map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markAsRead(notif.id)}
                      style={{
                        padding: "14px 20px",
                        borderBottom: "1px solid #f3f4f6",
                        cursor: "pointer",
                        background: notif.read ? "#fff" : "#f0f9ff",
                        transition: "background 0.2s ease"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                      onMouseLeave={(e) => e.currentTarget.style.background = notif.read ? "#fff" : "#f0f9ff"}
                    >
                      <div className="d-flex gap-3 align-items-start">
                        <i className={`bi ${getIcon(notif.type)}`} style={{ fontSize: "18px" }}></i>
                        <div className="flex-grow-1">
                          <p style={{ margin: 0, fontSize: "13px", color: "#1f2937", fontWeight: notif.read ? "400" : "500" }}>
                            {notif.message}
                          </p>
                          <small style={{ color: "#9ca3af" }}>{formatTime(notif.createdAt)}</small>
                        </div>
                        {!notif.read && (
                          <span
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: "#6366f1"
                            }}
                          ></span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {notifications.length > 0 && (
                <div
                  style={{
                    padding: "12px 20px",
                    borderTop: "1px solid #e5e7eb",
                    textAlign: "center"
                  }}
                >
                  <button
                    className="btn btn-sm"
                    onClick={clearNotifications}
                    style={{
                      color: "#6366f1",
                      background: "transparent",
                      border: "none",
                      fontSize: "13px"
                    }}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Clear all notifications
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="profile-wrapper" ref={menuRef}>
          <div
            className="profile-avatar"
            onClick={() => setOpen(!open)}
          >
            {firstLetter}
          </div>

          {open && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <div className="avatar-lg">{firstLetter}</div>
                <div>
                  <h6>{user.name}</h6>
                  <p>{user.email}</p>
                </div>
              </div>

              <div className="profile-meta">
                <p>
                  <strong>Role:</strong> {user.role}
                </p>
                <p>
                  <strong>Registered:</strong> {user.registeredAt}
                </p>
              </div>

              <button className="view-profile-btn" onClick={() => { setOpen(false); navigate("/profile"); }}>
                <i className="bi bi-person"></i>
                View Profile
              </button>

              <button className="logout-btn" onClick={handleLogout}>
                <i className="bi bi-box-arrow-right"></i>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
