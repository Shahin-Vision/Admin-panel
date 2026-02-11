import { useParams, useNavigate } from "react-router-dom";
import { getCompanyById, updateTask, addTask, addActivity, addMeeting } from "../api/company.api";
import { sendEmail } from "../api/email.api";
import { initiateCall, endCall } from "../api/call.api";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ActivityTimeline from "../components/ActivityTimeline";
import TaskItem from "../components/TaskItem";
import EmailComposer from "../components/EmailComposer";
import CallModal from "../components/CallModal";
import MeetingModal from "../components/MeetingModal"; // New import
import FormField from "../components/FormField";
import { useToast } from "../Context/ToastContext";
import { useNotifications } from "../Context/NotificationContext";
import "../styles/components.css";

export default function CompanyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const notifications = useNotifications();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showEmailComposer, setShowEmailComposer] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false); // New modal state

  // Task form
  const [taskForm, setTaskForm] = useState({
    title: "",
    dueDate: "",
    assignee: "",
    priority: "medium",
  });

  // Activity filter
  const [activityFilter, setActivityFilter] = useState("all");

  /* ================= LOAD COMPANY ================= */
  const loadCompany = async () => {
    const found = await getCompanyById(id);
    setCompany(found || null);
    setLoading(false);
  };

  useEffect(() => {
    loadCompany();
  }, [id]);

  /* ================= TASK HANDLERS ================= */
  const handleToggleTask = async (taskId) => {
    const task = company.tasks?.find((t) => t.id === taskId);
    if (!task) return;

    await updateTask(id, taskId, { completed: !task.completed });
    toast.success(task.completed ? "Task marked as incomplete" : "Task completed!");
    loadCompany();
  };

  const handleAddTask = async () => {
    if (!taskForm.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    await addTask(id, taskForm);
    toast.success("Task added successfully");
    setShowTaskModal(false);
    setTaskForm({ title: "", dueDate: "", assignee: "", priority: "medium" });
    loadCompany();
  };

  /* ================= MEETING HANDLER ================= */
  const handleAddMeeting = async (meetingData) => {
    await addMeeting(id, meetingData);
    toast.success("Meeting scheduled successfully");
    setShowMeetingModal(false);
    loadCompany();
  };

  /* ================= EMAIL HANDLER ================= */
  const handleSendEmail = async (emailData) => {
    await sendEmail({
      ...emailData,
      companyId: id,
      companyName: company.name,
    });

    // Add to activity
    await addActivity(id, {
      type: "email",
      title: `Email sent to ${emailData.to}`,
      description: emailData.subject,
    });

    toast.success("Email sent successfully");
    notifications?.notifyEmailSent(emailData.to);
    setShowEmailComposer(false);
    loadCompany();
  };

  /* ================= CALL HANDLERS ================= */
  const handleInitiateCall = async (phoneNumber) => {
    await initiateCall(phoneNumber, {
      name: company.name,
      companyId: id,
    });
  };

  const handleEndCall = async () => {
    const callData = await endCall();

    if (callData) {
      // Add to activity
      await addActivity(id, {
        type: "call",
        title: `Call with ${company.name}`,
        description: `Duration: ${Math.floor(callData.duration / 60)}m ${callData.duration % 60}s`,
      });

      toast.success("Call completed");
      notifications?.notifyCallMade(company.name);
      loadCompany();
    }
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!company) {
    return (
      <div className="d-flex bg-light min-vh-100">
        <Sidebar />
        <div className="flex-grow-1">
          <Topbar />
          <div className="container py-5 text-center">
            <i className="bi bi-building-x text-muted" style={{ fontSize: 64 }}></i>
            <h4 className="mt-3">Company not found</h4>
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/companies")}
            >
              Back to Companies
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= QUICK ACTIONS ================= */
  const quickActions = [
    {
      label: "Note",
      icon: "bi-journal-text",
      color: "primary",
      onClick: () => toast.info("Note feature coming soon"),
    },
    {
      label: "Email",
      icon: "bi-envelope",
      color: "info",
      onClick: () => setShowEmailComposer(true),
    },
    {
      label: "Call",
      icon: "bi-telephone",
      color: "success",
      onClick: () => setShowCallModal(true),
    },
    {
      label: "Task",
      icon: "bi-check2-square",
      color: "warning",
      onClick: () => setShowTaskModal(true),
    },
    {
      label: "Meeting",
      icon: "bi-calendar-event",
      color: "secondary",
      onClick: () => setShowMeetingModal(true), // Open meeting modal
    },
  ];

  /* ================= FILTER ACTIVITIES ================= */
  const getFilteredActivities = () => {
    const activities = company.activity || [];

    if (activityFilter === "all") return activities;
    return activities.filter((a) => a.type === activityFilter);
  };

  /* ================= GET UPCOMING ITEMS ================= */
  const getUpcomingItems = () => {
    const now = new Date();
    const items = [];

    // Pending Tasks
    if (company.tasks) {
      company.tasks.forEach((t) => {
        if (!t.completed && t.dueDate && new Date(t.dueDate) >= now) {
          items.push({
            id: t.id,
            type: "task",
            title: t.title,
            date: t.dueDate,
            data: t,
          });
        }
      });
    }

    // Future Meetings (from activity)
    if (company.activity) {
      company.activity.forEach((a) => {
        if (a.type === "meeting" && a.date && new Date(a.date) >= now) {
          items.push({
            id: a.id,
            type: "meeting",
            title: a.title,
            date: a.date,
            data: a,
          });
        }
      });
    }

    // Sort by date ascending
    return items.sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5);
  };

  /* ================= GET OVERDUE TASKS ================= */
  const getOverdueTasks = () => {
    const tasks = company.tasks || [];
    const now = new Date();

    return tasks.filter(
      (t) => !t.completed && t.dueDate && new Date(t.dueDate) < now
    );
  };

  return (
    <div className="d-flex bg-light min-vh-100">
      <Sidebar />

      <div className="flex-grow-1">
        <Topbar />

        <div className="container-fluid px-4 py-4">
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <button
                className="btn btn-link p-0 mb-2"
                onClick={() => navigate("/companies")}
              >
                ← Back to companies
              </button>
              <h3 className="fw-bold mb-0">{company.name}</h3>
              <span className="text-muted">Company record</span>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-pencil me-1"></i>
                Edit
              </button>
              <button className="btn btn-outline-danger btn-sm">
                <i className="bi bi-trash me-1"></i>
                Delete
              </button>
            </div>
          </div>

          <div className="row g-4">
            {/* LEFT COLUMN */}
            <div className="col-lg-8">
              {/* COMPANY INFO */}
              <div className="card mb-4">
                <div className="card-header bg-white fw-semibold">
                  <i className="bi bi-building me-2"></i>
                  Company Information
                </div>

                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <small className="text-muted">Company Name</small>
                      <div className="fw-semibold">{company.name}</div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Email</small>
                      <div>
                        {company.email ? (
                          <a href={`mailto:${company.email}`}>{company.email}</a>
                        ) : (
                          "--"
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Phone</small>
                      <div>
                        {company.phone ? (
                          <a href={`tel:${company.phone}`}>{company.phone}</a>
                        ) : (
                          "--"
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Website</small>
                      <div>
                        {company.website ? (
                          <a href={company.website} target="_blank" rel="noreferrer">
                            {company.website}
                          </a>
                        ) : (
                          "--"
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">City</small>
                      <div>{company.city || "--"}</div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Country</small>
                      <div>{company.country || "--"}</div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Industry</small>
                      <div>
                        {company.industry ? (
                          <span className="badge bg-light text-dark">
                            {company.industry}
                          </span>
                        ) : (
                          "--"
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Owners</small>
                      <div>
                        {Array.isArray(company.owners) && company.owners.length > 0 ? (
                          <div className="d-flex flex-wrap gap-1">
                            {company.owners.map((owner) => (
                              <span
                                key={owner}
                                className="badge"
                                style={{ background: "#dbeafe", color: "#1e40af" }}
                              >
                                {owner}
                              </span>
                            ))}
                          </div>
                        ) : company.owner ? (
                          <span
                            className="badge"
                            style={{ background: "#dbeafe", color: "#1e40af" }}
                          >
                            {company.owner}
                          </span>
                        ) : (
                          "No owner"
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <small className="text-muted">Created At</small>
                      <div>
                        {company.createdAt
                          ? new Date(company.createdAt).toLocaleString()
                          : "--"}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {company.description && (
                    <div className="mt-4">
                      <small className="text-muted">Description</small>
                      <div
                        className="mt-1 p-3 bg-light rounded"
                        dangerouslySetInnerHTML={{ __html: company.description }}
                      />
                    </div>
                  )}

                  {/* Attachments */}
                  {company.attachments?.length > 0 && (
                    <div className="mt-4">
                      <small className="text-muted">
                        Attachments ({company.attachments.length})
                      </small>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {company.attachments.map((file) => (
                          <div
                            key={file.id}
                            className="d-flex align-items-center gap-2 p-2 border rounded"
                            style={{ background: "#f9fafb" }}
                          >
                            <i className="bi bi-file-earmark"></i>
                            <span className="small">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* TASKS */}
              <div className="card mb-4">
                <div className="card-header bg-white fw-semibold d-flex justify-content-between align-items-center">
                  <span>
                    <i className="bi bi-check2-square me-2"></i>
                    Tasks
                    {getOverdueTasks().length > 0 && (
                      <span className="badge bg-danger ms-2">
                        {getOverdueTasks().length} overdue
                      </span>
                    )}
                  </span>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => setShowTaskModal(true)}
                  >
                    <i className="bi bi-plus me-1"></i>
                    Add Task
                  </button>
                </div>
                <div className="card-body">
                  {company.tasks?.length > 0 ? (
                    company.tasks.map((task) => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        onToggleComplete={handleToggleTask}
                      />
                    ))
                  ) : (
                    <div className="text-center text-muted py-4">
                      <i className="bi bi-clipboard" style={{ fontSize: 32 }}></i>
                      <p className="mt-2 mb-0">No tasks yet</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTIVITY TIMELINE */}
              <div className="card">
                <div className="card-header bg-white fw-semibold d-flex justify-content-between align-items-center">
                  <span>
                    <i className="bi bi-clock-history me-2"></i>
                    Activity Timeline
                  </span>

                  {/* Activity Filter */}
                  <select
                    className="form-select form-select-sm"
                    style={{ width: 140 }}
                    value={activityFilter}
                    onChange={(e) => setActivityFilter(e.target.value)}
                  >
                    <option value="all">All Activities</option>
                    <option value="task">Tasks</option>
                    <option value="meeting">Meetings</option>
                    <option value="call">Calls</option>
                    <option value="email">Emails</option>
                    <option value="ticket">Tickets</option>
                    <option value="note">Notes</option>
                  </select>
                </div>
                <div className="card-body">
                  <ActivityTimeline
                    activities={getFilteredActivities()}
                    showTickets={true}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-lg-4">
              {/* QUICK ACTIONS */}
              <div className="card mb-4">
                <div className="card-header bg-white fw-semibold">
                  <i className="bi bi-lightning me-2"></i>
                  Quick Actions
                </div>

                <div className="card-body">
                  <div className="d-flex flex-wrap gap-3">
                    {quickActions.map((a) => (
                      <div
                        key={a.label}
                        className="border rounded text-center p-3 flex-fill"
                        style={{ minWidth: "90px", cursor: "pointer" }}
                        onClick={a.onClick}
                      >
                        <i
                          className={`bi ${a.icon} text-${a.color}`}
                          style={{ fontSize: "22px" }}
                        ></i>
                        <div className="small mt-1">{a.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* UPCOMING TASKS & MEETINGS */}
              {getUpcomingItems().length > 0 && (
                <div className="card mb-4">
                  <div className="card-header bg-white fw-semibold">
                    <i className="bi bi-calendar-check me-2"></i>
                    Upcoming Tasks & Meetings
                  </div>
                  <div className="card-body">
                    {getUpcomingItems().map((item) => (
                      <div key={item.id} className="mb-2">
                        {item.type === "task" ? (
                          <TaskItem
                            task={item.data}
                            onToggleComplete={handleToggleTask}
                          />
                        ) : (
                          <div className="border rounded p-3 bg-white">
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <i className="bi bi-calendar-event text-primary me-2"></i>
                                <span className="fw-medium">{item.title}</span>
                              </div>
                              <span className="badge bg-light text-dark">{item.data.duration}m</span>
                            </div>
                            <small className="text-muted d-block mt-1">
                              {new Date(item.date).toLocaleString([], {
                                weekday: 'short', month: 'short', day: 'numeric',
                                hour: '2-digit', minute: '2-digit'
                              })}
                            </small>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STATUS */}
              <div className="card">
                <div className="card-header bg-white fw-semibold">
                  <i className="bi bi-info-circle me-2"></i>
                  Status
                </div>
                <div className="card-body">
                  <span className="badge bg-success">Active</span>

                  <div className="mt-3">
                    <small className="text-muted d-block">Tasks</small>
                    <span>
                      {company.tasks?.filter((t) => t.completed).length || 0} /{" "}
                      {company.tasks?.length || 0} completed
                    </span>
                  </div>

                  <div className="mt-2">
                    <small className="text-muted d-block">Activities</small>
                    <span>{company.activity?.length || 0} total</span>
                  </div>

                  <div className="mt-2">
                    <small className="text-muted d-block">Attachments</small>
                    <span>{company.attachments?.length || 0} files</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODALS */}
      <EmailComposer
        show={showEmailComposer}
        onClose={() => setShowEmailComposer(false)}
        onSend={handleSendEmail}
        defaultTo={company.email || ""}
        companyName={company.name}
        existingAttachments={company.attachments || []}
      />

      <CallModal
        show={showCallModal}
        onClose={() => setShowCallModal(false)}
        contact={{ name: company.name, phone: company.phone }}
        onInitiateCall={handleInitiateCall}
        onEndCall={handleEndCall}
      />

      <MeetingModal
        show={showMeetingModal}
        onClose={() => setShowMeetingModal(false)}
        onSave={handleAddMeeting}
        companyName={company.name}
      />

      {/* ADD TASK MODAL - Keeping here for simplicity instead of specialized component */}
      {showTaskModal && (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-plus-square me-2"></i>
                  Add Task
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setShowTaskModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <FormField
                  label="Task Title"
                  name="title"
                  value={taskForm.title}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, title: e.target.value })
                  }
                  required
                  placeholder="Enter task title"
                />

                <FormField
                  label="Due Date"
                  name="dueDate"
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, dueDate: e.target.value })
                  }
                />

                <FormField
                  label="Assignee"
                  name="assignee"
                  value={taskForm.assignee}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, assignee: e.target.value })
                  }
                  placeholder="Enter assignee name"
                />

                <div className="form-field">
                  <label className="form-label">Priority</label>
                  <select
                    className="form-select"
                    value={taskForm.priority}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setShowTaskModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleAddTask}>
                  <i className="bi bi-plus me-1"></i>
                  Add Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
