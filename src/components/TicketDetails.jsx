import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import NoteModal from "./NoteModal";
import EmailComposer from "./EmailComposer";
import CallModal from "./Callmodel";
import TaskModal from "./TaskModal";
import MeetingModal from "./MeetingModel";
import "../styles/dashboard.css";
import "../styles/components.css";
import "../styles/tickets.css";

export default function TicketDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const ticket = state?.ticket;

  const [activeTab, setActiveTab] = useState("activity");
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);

  // Mock data/handlers for now since backend integration wasn't requested
  const [notes, setNotes] = useState([]);
  const [emails, setEmails] = useState([]);
  const [calls, setCalls] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [meetings, setMeetings] = useState([]);

  if (!ticket) {
    return (
      <div className="dashboard">
        <Sidebar />
        <div className="main-content">
          <Topbar />
          <div className="container-fluid px-4 py-4 text-center">
            <h3>No ticket data found</h3>
            <button className="btn btn-primary mt-3" onClick={() => navigate("/tickets")}>
              Back to Tickets
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Mock logic for adding items
  const handleAddNote = (content) => {
    setNotes([{ id: Date.now(), content, createdAt: new Date().toISOString() }, ...notes]);
    setShowNoteModal(false);
  };
  const handleSendEmail = (data) => {
    setEmails([{ id: Date.now(), ...data, createdAt: new Date().toISOString() }, ...emails]);
    setShowEmailModal(false);
  };
  const handleCall = () => {
    setCalls([{ id: Date.now(), phone: ticket.phone, createdAt: new Date().toISOString() }, ...calls]);
    setShowCallModal(false);
  };
  const handleAddTask = (data) => {
    setTasks([{ id: Date.now(), ...data, createdAt: new Date().toISOString() }, ...tasks]);
    setShowTaskModal(false);
  };
  const handleAddMeeting = (data) => {
    setMeetings([{ id: Date.now(), ...data, createdAt: new Date().toISOString() }, ...meetings]);
    setShowMeetingModal(false);
  };

  const upcomingTasks = tasks.filter(t => !t.completed).map(task => ({
    title: task.title,
    assigned: task.assignee || ticket.owner || "Unassigned",
    overdue: task.dueDate && new Date(task.dueDate) < new Date(),
    date: task.dueDate ? new Date(task.dueDate).toLocaleDateString() : new Date(task.createdAt).toLocaleDateString(),
  }));

  const activities = [
    ...notes.map(n => ({ type: "Note", title: "Note added", description: n.content, date: new Date(n.createdAt).toLocaleString() })),
    { type: "Ticket", title: "Ticket created", description: `Created by ${ticket.owner}`, date: ticket.createdAt }
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="dashboard" style={{ height: "100vh", overflow: "hidden" }}>
      <Sidebar />

      <div className="main-content" style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar />

        <div className="container-fluid px-4 py-3" style={{ flex: 1, overflow: "hidden" }}>
          <div className="row g-4" style={{ height: "100%" }}>

            {/* LEFT COLUMN - TICKET PROFILE */}
            <div className="col-lg-3" style={{ height: "100%", overflowY: "auto" }}>
              <div className="card border-0 shadow-lg p-4 h-100 ticket-profile-card">
                <button
                  className="ticket-back-btn"
                  onClick={() => navigate("/tickets")}
                >
                  <i className="bi bi-arrow-left me-2"></i> Back to Tickets
                </button>

                <div className="text-center mb-4">
                  <div className="ticket-avatar">
                    {ticket.name?.charAt(0)?.toUpperCase() || "T"}
                  </div>
                  <h5 className="fw-bold mb-1 tickets-title">{ticket.name}</h5>
                  <div style={{ color: "#6366f1", fontSize: "14px" }}>{ticket.status}</div>
                </div>

                <div className="d-flex justify-content-between gap-2 mb-4">
                  {[
                    { icon: "bi-sticky-fill", label: "Note", onClick: () => setShowNoteModal(true), color: "#f59e0b" },
                    { icon: "bi-envelope-fill", label: "Email", onClick: () => setShowEmailModal(true), color: "#3b82f6" },
                    { icon: "bi-telephone-fill", label: "Call", onClick: () => setShowCallModal(true), color: "#10b981" },
                    { icon: "bi-check2-square", label: "Task", onClick: () => setShowTaskModal(true), color: "#8b5cf6" },
                    { icon: "bi-calendar-event-fill", label: "Meet", onClick: () => setShowMeetingModal(true), color: "#ec4899" }
                  ].map((btn, idx) => (
                    <button key={idx} className="btn d-flex flex-column align-items-center py-2 px-2"
                      style={{ flex: 1, background: `${btn.color}15`, border: "none", borderRadius: "12px", fontSize: "10px", fontWeight: "500", color: btn.color }}
                      onClick={btn.onClick}
                    >
                      <i className={`bi ${btn.icon} mb-1`} style={{ fontSize: "16px" }}></i>
                      {btn.label}
                    </button>
                  ))}
                </div>

                <div className="ticket-about-section">
                  <h6 className="fw-bold mb-3 ticket-info-label">
                    <i className="bi bi-info-circle me-2"></i>About this Ticket
                  </h6>
                  <div className="row g-3">
                    <div className="col-12 mb-2">
                      <div className="text-muted small text-uppercase">Description</div>
                      <div className="fw-medium text-dark">{ticket.description || "No description provided."}</div>
                    </div>
                    <div className="col-6">
                      <div className="text-muted small text-uppercase">Owner</div>
                      <div className="fw-medium text-dark">{ticket.owner}</div>
                    </div>
                    <div className="col-6">
                      <div className="text-muted small text-uppercase">Priority</div>
                      <div className="fw-medium text-dark">{ticket.priority}</div>
                    </div>
                    <div className="col-6">
                      <div className="text-muted small text-uppercase">Source</div>
                      <div className="fw-medium text-dark">{ticket.source}</div>
                    </div>
                    <div className="col-6">
                      <div className="text-muted small text-uppercase">Created</div>
                      <div className="fw-medium text-dark">{ticket.createdAt}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER COLUMN - ACTIVITY FEED */}
            <div className="col-lg-6" style={{ height: "100%", overflowY: "auto" }}>
              <div className="card border-0 shadow-sm p-3 h-100 ticket-activity-card">
                <div className="d-flex justify-content-between mb-3">
                  <div className="input-group" style={{ maxWidth: 400 }}>
                    <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
                    <input className="form-control" placeholder="Search activities" />
                  </div>
                </div>

                <ul className="nav nav-tabs mb-3">
                  {["activity", "notes", "emails", "calls", "tasks", "meetings"].map(tab => (
                    <li key={tab} className="nav-item">
                      <button className={`nav-link ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    </li>
                  ))}
                </ul>

                <div style={{ flex: 1, overflowY: "auto" }}>
                  {activeTab === "activity" && (
                    <>
                      <h6 className="fw-bold mb-3">Upcoming</h6>
                      {upcomingTasks.length > 0 ? upcomingTasks.map((t, i) => (
                        <div key={i} className="card p-3 mb-3 border">
                          <div className="d-flex justify-content-between">
                            <div><strong>{t.title}</strong><div className="text-muted small">Assigned to {t.assigned}</div></div>
                            <div className="text-muted small">{t.date}</div>
                          </div>
                        </div>
                      )) : <p className="text-muted small">No upcoming tasks.</p>}

                      <h6 className="fw-bold mt-4 mb-3">Activity History</h6>
                      {activities.map((a, i) => (
                        <div key={i} className="card p-3 mb-3 border">
                          <div className="d-flex justify-content-between">
                            <div>
                              <span className="badge bg-secondary me-2">{a.type}</span>
                              <strong>{a.title}</strong>
                              {a.description && <div className="text-muted small mt-1">{a.description}</div>}
                            </div>
                            <div className="text-muted small">{a.date}</div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {/* Placeholders for other tabs for brevity, similar structure to LeadsProfile */}
                  {activeTab !== "activity" && (
                    <div className="text-center py-5 text-muted">
                      <i className="bi bi-inbox fs-1 mb-3 d-block"></i>
                      <p>No {activeTab} yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - AI & ATTACHMENTS */}
            <div className="col-lg-3" style={{ height: "100%", overflowY: "auto" }}>

              {/* AI Summary Box */}
              <div className="card p-3 mb-4 ticket-ai-summary">
                <div className="d-flex align-items-center gap-2 mb-2" style={{ color: "#6366f1" }}>
                  <i className="bi bi-robot fs-5"></i>
                  <h6 className="fw-bold mb-0">AI Ticket Summary</h6>
                </div>
                <p className="small text-muted mb-0" style={{ lineHeight: "1.6" }}>
                  The ticket titled <strong>"{ticket.name}"</strong> is currently <strong>{ticket.status}</strong>.
                  It has no associated conversation, call, or note transcripts yet.
                  There are no additional details or properties available for this ticket at this time.
                </p>
              </div>

              {/* Attachments Box */}
              <div className="card border-0 shadow-sm p-3 ticket-attachments-box">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">Attachments</h6>
                  <button className="btn btn-link btn-sm text-decoration-none p-0" style={{ color: "#6366f1" }}>+ Add</button>
                </div>
                <div className="ticket-attachment-placeholder">
                  <small>See the files attached to your activities or uploaded to this record.</small>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      <NoteModal show={showNoteModal} onClose={() => setShowNoteModal(false)} onSave={handleAddNote} />
      <EmailComposer show={showEmailModal} onClose={() => setShowEmailModal(false)} onSend={handleSendEmail} />
      <CallModal show={showCallModal} onClose={() => setShowCallModal(false)} onInitiateCall={handleCall} onEndCall={() => { }} contact={{ name: ticket.name, phone: ticket.phone }} />
      <TaskModal show={showTaskModal} onClose={() => setShowTaskModal(false)} onSave={handleAddTask} />
      <MeetingModal show={showMeetingModal} onClose={() => setShowMeetingModal(false)} onSave={handleAddMeeting} companyName={ticket.name} />

    </div>
  );
}
