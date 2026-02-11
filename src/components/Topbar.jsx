import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../Context/NotificationContext";
import GlobelSearch from "./GlobelSearch";
import "../styles/topbar.css";
import "../styles/components.css";

export default function Topbar({ onMenuClick }) {
  const user = {
    name: "sulthan",
    email: "sulthan@gmail.com",
    role: "Admin",
    registeredAt: "12 Jan 2025",
  };

  const firstLetter = user.name.charAt(0).toUpperCase();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications() || {};

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut for global search (Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const formatNotifTime = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case "create":
        return { icon: "bi-plus-circle", color: "create" };
      case "update":
        return { icon: "bi-pencil-square", color: "update" };
      case "delete":
        return { icon: "bi-trash", color: "delete" };
      case "email":
        return { icon: "bi-envelope", color: "create" };
      case "call":
        return { icon: "bi-telephone", color: "update" };
      default:
        return { icon: "bi-bell", color: "create" };
    }
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <button className="menu-btn" onClick={onMenuClick}>
            <i className="bi bi-list"></i>
          </button>
          <h4 className="brand">CRM</h4>
        </div>

        <div className="topbar-right">
          {/* GLOBAL SEARCH */}
          <div
            className="search-box"
            onClick={() => setSearchOpen(true)}
            style={{ cursor: "pointer" }}
          >
            <i className="bi bi-search"></i>
            <input
              placeholder="Search (Ctrl+K)"
              readOnly
              style={{ cursor: "pointer" }}
            />
          </div>

          {/* NOTIFICATIONS */}
          <div className="position-relative" ref={notifRef}>
            <button
              className="icon-btn"
              onClick={() => {
                setNotifOpen(!notifOpen);
                setProfileOpen(false);
              }}
            >
              <i className="bi bi-bell"></i>
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>

            {notifOpen && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h6>Notifications</h6>
                  {unreadCount > 0 && (
                    <button
                      className="btn btn-link btn-sm p-0"
                      onClick={markAllAsRead}
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="notification-list">
                  {notifications && notifications.length > 0 ? (
                    notifications.slice(0, 10).map((notif) => {
                      const { icon, color } = getNotifIcon(notif.type);
                      return (
                        <div
                          key={notif.id}
                          className={`notification-item ${!notif.read ? "unread" : ""}`}
                          onClick={() => markAsRead && markAsRead(notif.id)}
                        >
                          <div className={`notification-icon ${color}`}>
                            <i className={`bi ${icon}`}></i>
                          </div>
                          <div className="notification-content">
                            <div className="notification-text">
                              <strong>{notif.title}</strong>
                              {" - "}
                              {notif.message}
                            </div>
                            <div className="notification-time">
                              {formatNotifTime(notif.createdAt)}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center text-muted py-4">
                      <i className="bi bi-bell-slash" style={{ fontSize: 24 }}></i>
                      <p className="mt-2 mb-0 small">No notifications</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PROFILE */}
          <div className="profile-wrapper" ref={profileRef}>
            <div
              className="profile-avatar"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotifOpen(false);
              }}
            >
              {firstLetter}
            </div>

            {profileOpen && (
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

                <button className="logout-btn" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right"></i>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GLOBAL SEARCH MODAL */}
      <GlobelSearch show={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
