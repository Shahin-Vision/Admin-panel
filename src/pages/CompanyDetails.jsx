import { useParams, useNavigate } from "react-router-dom";
import {
    getCompanyById,
    updateTask,
    initiateCall,
    sendEmail,
    addTask,
    addMeeting,
    addActivity
} from "../api/company.api";
import { useEffect, useState, useMemo } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import CallModal from "../components/Callmodel";
import EmailComposer from "../components/EmailComposer";
import TaskModal from "../components/TaskModal";
import MeetingModal from "../components/MeetingModel";
import NoteModal from "../components/NoteModal";
import { useToast } from "../Context/ToastContext";
import { useNotifications } from "../Context/NotificationContext";
import "../styles/dashboard.css";
import "../styles/components.css";

export default function CompanyDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { addNotification } = useNotifications();

    const [company, setCompany] = useState(null);
    const [loading, setLoading] = useState(true);

    // Modals
    const [showCallModal, setShowCallModal] = useState(false);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [showMeetingModal, setShowMeetingModal] = useState(false);
    const [showNoteModal, setShowNoteModal] = useState(false);

    /* ================= LOAD DATA ================= */
    const loadCompany = async () => {
        const found = await getCompanyById(id);
        setCompany(found || null);
        setLoading(false);
    };

    useEffect(() => {
        loadCompany();
    }, [id]);

    /* ================= ACTIONS ================= */
    const handleCall = async (phoneNumber) => {
        await initiateCall(company.id, phoneNumber);
        showToast("Call logged successfully", "success");
        addNotification(`Called ${company.name}`, "info");
        loadCompany(); // Refresh timeline
    };

    const handleEmail = async (emailData) => {
        await sendEmail(company.id, emailData);
        showToast("Email sent successfully", "success");
        addNotification(`Emailed ${company.name}`, "info");
        loadCompany();
    };

    const handleAddTask = async (taskData) => {
        await addTask(company.id, taskData);
        showToast("Task added successfully", "success");
        addNotification(`Task created for ${company.name}`, "success");
        setShowTaskModal(false);
        loadCompany();
    };

    const handleAddMeeting = async (meetingData) => {
        await addMeeting(company.id, meetingData);
        showToast("Meeting scheduled successfully", "success");
        addNotification(`Meeting scheduled with ${company.name}`, "success");
        setShowMeetingModal(false);
        loadCompany();
    };

    const handleAddNote = async (noteContent) => {
        await addActivity(company.id, {
            type: "note",
            title: "Note added", // Or maybe extract first few words?
            text: noteContent,
            owner: "You"
        });
        showToast("Note added successfully", "success");
        // No global notification for internal notes usually, but consistent with request
        setShowNoteModal(false);
        loadCompany();
    };

    const toggleTask = async (taskId, currentStatus) => {
        await updateTask(company.id, taskId, { completed: !currentStatus });
        showToast("Task updated", "success");
        loadCompany();
    };

    /* ================= TIMELINE LOGIC ================= */
    const timelineData = useMemo(() => {
        if (!company) return { upcoming: [], past: [] };

        const allItems = [];

        // 1. Activities (Logs, Notes, Tickets)
        if (company.activity) {
            company.activity.forEach(a => allItems.push({ ...a, source: 'activity' }));
        }

        // 2. Interactive Tasks (only push if not already logged as activity - api adds 'Task: Title' activity)
        // Actually, let's prioritize showing the interactive Task item.
        // If we have duplicate "Task: Title" activity, it might be redundant.
        // But for now, let's keep logic simple: show everything available.
        if (company.tasks) {
            company.tasks.forEach(t => {
                allItems.push({
                    id: t.id,
                    type: 'task',
                    title: t.title,
                    description: t.description || `Priority: ${t.priority}, Assignee: ${t.assignee || 'Unassigned'}`,
                    at: t.createdAt,
                    date: t.dueDate,
                    completed: t.completed,
                    source: 'task_object'
                });
            });
        }

        // 3. Meetings
        if (company.meetings) {
            company.meetings.forEach(m => {
                allItems.push({
                    id: m.id,
                    type: 'meeting',
                    title: m.title,
                    description: m.description,
                    date: m.date,
                    at: m.date,
                    source: 'meeting_object'
                });
            });
        }

        // Sort items (Newest first for determining upcoming/past split? No, usually chronologically)
        // Actually: Past = Newest first (History). Upcoming = Nearest future first.

        const now = new Date();
        const upcoming = [];
        const past = [];

        allItems.forEach(item => {
            // Determine effective date for sorting/grouping
            const itemDate = new Date(item.date || item.at || 0);

            // Logic:
            // Tasks: If !completed, it is upcoming (even if overdue!). If completed, it is past.
            // Meetings: If date > now, upcoming. Else past.
            // Notes/Calls/Emails: Always past.

            let isUpcoming = false;

            if (item.type === 'task') {
                if (!item.completed) isUpcoming = true;
            } else if (item.type === 'meeting') {
                if (itemDate > now) isUpcoming = true;
            }

            if (isUpcoming) {
                upcoming.push(item);
            } else {
                past.push(item);
            }
        });

        // Sort Upcoming: Earliest date first (ascending)
        upcoming.sort((a, b) => {
            const dateA = new Date(a.date || a.at || 0);
            const dateB = new Date(b.date || b.at || 0);
            return dateA - dateB;
        });

        // Sort Past: Latest date first (descending)
        past.sort((a, b) => {
            const dateA = new Date(a.date || a.at || 0);
            const dateB = new Date(b.date || b.at || 0);
            return dateB - dateA;
        });

        return { upcoming, past };

    }, [company]);

    /* ================= RENDER HELPERS ================= */
    const isOverdue = (dateString) => {
        if (!dateString) return false;
        const d = new Date(dateString);
        const now = new Date();
        return d < now;
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-primary"></div>
            </div>
        );
    }

    if (!company) {
        return (
            <div className="d-flex bg-light min-vh-100">
                <Sidebar />
                <div className="flex-grow-1">
                    <Topbar />
                    <div className="container py-5 text-center">
                        <h4>Company not found</h4>
                        <button className="btn btn-primary mt-3" onClick={() => navigate("/companies")}>
                            Back to Companies
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    /* ================= QUICK ACTIONS NEW STYLE ================= */
    const quickActionButtons = [
        { label: "Note", icon: "bi-journal-text", color: "primary", action: () => setShowNoteModal(true) },
        { label: "Email", icon: "bi-envelope", color: "info", action: () => setShowEmailModal(true) },
        { label: "Call", icon: "bi-telephone", color: "success", action: () => setShowCallModal(true) },
        { label: "Task", icon: "bi-check2-square", color: "warning", action: () => setShowTaskModal(true) },
        { label: "Meeting", icon: "bi-calendar-event", color: "secondary", action: () => setShowMeetingModal(true) },
    ];

    // Info Fields Configuration
    const infoFields = [
        { label: "Company Name", value: company.name },
        { label: "Email", value: company.email, isLink: true, href: `mailto:${company.email}` },
        { label: "Phone", value: company.phone, isLink: true, href: `tel:${company.phone}` },
        { label: "Website", value: company.website, isLink: true, href: company.website, target: "_blank" },
        { label: "City", value: company.city },
        { label: "Country", value: company.country || "India" }, // Mock if missing
        { label: "Industry", value: company.industry, isBadge: true },
        { label: "Owners", value: company.owners?.join(", ") || "No owner" },
        { label: "Created At", value: company.createdAt ? new Date(company.createdAt).toLocaleString() : "1/28/2026, 3:09:15 PM" }
    ];

    return (
        <div className="dashboard">
            <Sidebar />

            <div className="main-content">
                <Topbar />

                <div className="container-fluid px-4 py-4">

                    {/* HEADER */}
                    <div className="d-flex justify-content-between align-items-start mb-4">
                        <div>
                            <button className="btn btn-link p-0 mb-1 text-decoration-none" onClick={() => navigate("/companies")}>
                                ← Back to companies
                            </button>
                            <h2 className="fw-bold mb-0">{company.name}</h2>
                            <p className="text-muted mb-0">Company record</p>
                        </div>

                        <div className="d-flex gap-2">
                            {/* Actions removed as per request */}
                        </div>
                    </div>

                    <div className="row g-4">
                        {/* LEFT COLUMN: COMPANY INFO */}
                        <div className="col-lg-8">

                            {/* COMPANY INFORMATION CARD */}
                            <div className="card mb-4 border-0 shadow-sm">
                                <div className="card-body p-4">
                                    <h6 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <i className="bi bi-building"></i> Company Information
                                    </h6>

                                    <div className="row g-4">
                                        {infoFields.map((field, idx) => (
                                            <div key={idx} className="col-md-6">
                                                <small className="text-muted d-block mb-1">{field.label}</small>
                                                {field.isBadge ? (
                                                    <span className="badge bg-light text-dark border">{field.value}</span>
                                                ) : field.isLink && field.value ? (
                                                    <a href={field.href} target={field.target || "_self"} className="text-primary text-decoration-none fw-medium">
                                                        {field.value}
                                                    </a>
                                                ) : (
                                                    <div className="fw-medium text-dark">{field.value || "--"}</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* TASKS / ACTIVITY SECTION */}
                            <div className="card border-0 shadow-sm">
                                <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
                                    <h6 className="fw-bold mb-0">
                                        <i className="bi bi-check2-square me-2"></i> Tasks & Activities
                                    </h6>
                                    <button className="btn btn-primary btn-sm" onClick={() => setShowTaskModal(true)}>
                                        <i className="bi bi-plus me-1"></i> Add Task
                                    </button>
                                </div>
                                <div className="card-body p-4">

                                    {/* UPCOMING TASKS */}
                                    {timelineData.upcoming.length > 0 && (
                                        <div className="mb-4">
                                            <h6 className="text-uppercase text-muted small fw-bold mb-3">Upcoming</h6>
                                            <div className="d-flex flex-column gap-2">
                                                {timelineData.upcoming.map(item => (
                                                    <div key={item.id} className="d-flex align-items-center gap-3 p-3 border rounded bg-light">
                                                        {/* Checkbox */}
                                                        {item.type === 'task' ? (
                                                            <div
                                                                className={`task-checkbox ${item.completed ? 'completed' : ''}`}
                                                                onClick={() => toggleTask(item.id, item.completed)}
                                                                style={{ cursor: 'pointer' }}
                                                            >
                                                                {item.completed && <i className="bi bi-check text-white"></i>}
                                                            </div>
                                                        ) : (
                                                            <i className="bi bi-calendar-event text-primary fs-5"></i>
                                                        )}

                                                        {/* Content */}
                                                        <div className="flex-grow-1">
                                                            <div className="d-flex justify-content-between">
                                                                <div className="fw-semibold">{item.title}</div>
                                                                <small className={isOverdue(item.date) ? "text-danger fw-bold" : "text-muted"}>
                                                                    {item.date ? new Date(item.date).toLocaleDateString() : ""}
                                                                </small>
                                                            </div>
                                                            {item.description && <div className="text-muted small text-truncate" style={{ maxWidth: '400px' }}>{item.description}</div>}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* HISTORY */}
                                    <div>
                                        <h6 className="text-uppercase text-muted small fw-bold mb-3">Activity History</h6>
                                        <div className="activity-timeline">
                                            {timelineData.past.map((item, idx) => (
                                                <div key={idx} className={`activity-item ${item.type}`}>
                                                    <div className="activity-header">
                                                        <span className="activity-title text-capitalize">{item.type}</span>
                                                        <small className="text-muted">{new Date(item.at || item.date).toLocaleString()}</small>
                                                    </div>
                                                    <div className="fw-semibold">{item.title}</div>
                                                    <div className="small text-muted" dangerouslySetInnerHTML={{ __html: item.description || item.text || "" }} />
                                                </div>
                                            ))}
                                            {timelineData.past.length === 0 && <p className="text-muted small">No history yet.</p>}
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>

                        {/* RIGHT COLUMN: ACTIONS & STATUS */}
                        <div className="col-lg-4">

                            {/* QUICK ACTIONS */}
                            <div className="card mb-4 border-0 shadow-sm">
                                <div className="card-body p-4">
                                    <h6 className="fw-bold mb-4">
                                        <i className="bi bi-lightning-charge"></i> Quick Actions
                                    </h6>
                                    <div className="row g-2">
                                        {quickActionButtons.map((btn) => (
                                            <div key={btn.label} className="col-6">
                                                <button
                                                    className="btn btn-outline-light text-dark border w-100 p-3 h-100 d-flex flex-column align-items-center justify-content-center gap-2"
                                                    onClick={btn.action}
                                                    style={{ minHeight: '100px' }}
                                                >
                                                    <i className={`bi ${btn.icon} text-${btn.color} fs-3`}></i>
                                                    <span className="small fw-medium">{btn.label}</span>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* STATUS CARD */}
                            <div className="card mb-4 border-0 shadow-sm">
                                <div className="card-body p-4">
                                    <h6 className="fw-bold mb-4">
                                        <i className="bi bi-info-circle"></i> Status
                                    </h6>
                                    <div className="mb-4">
                                        <span className="badge bg-success px-3 py-2 rounded-pill">Active</span>
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="text-muted small">Tasks</span>
                                        <span className="fw-bold small">
                                            {company.tasks?.filter(t => t.completed).length || 0} / {company.tasks?.length || 0} completed
                                        </span>
                                    </div>
                                    <div className="progress" style={{ height: 6 }}>
                                        <div
                                            className="progress-bar bg-success"
                                            style={{
                                                width: `${company.tasks?.length ? (company.tasks.filter(t => t.completed).length / company.tasks.length) * 100 : 0}%`
                                            }}
                                        ></div>
                                    </div>

                                    <hr className="my-4" />

                                    <div className="mb-2">
                                        <span className="text-muted small d-block mb-1">Recent Activities</span>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="bg-light rounded p-1">
                                                <i className="bi bi-envelope text-primary"></i>
                                            </div>
                                            <div className="small text-truncate">Email sent to {company.email}</div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* ATTACHMENTS */}
                            <div className="card border-0 shadow-sm">
                                <div className="card-header bg-white border-0 fw-bold d-flex justify-content-between align-items-center pt-4 px-4">
                                    <span>Attachments</span>
                                    <button className="btn btn-sm btn-light rounded-circle" style={{ width: 32, height: 32 }}>+</button>
                                </div>
                                <div className="card-body px-4 pb-4">
                                    {company.attachments && company.attachments.length > 0 ? (
                                        <div className="d-flex flex-column gap-2">
                                            {company.attachments.map((file, i) => (
                                                <div key={i} className="d-flex align-items-center gap-2 p-2 border rounded bg-light">
                                                    <i className="bi bi-file-earmark-text text-primary"></i>
                                                    <div className="text-truncate" style={{ maxWidth: 150 }}>{file.name}</div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-muted small text-center py-2">No files attached</div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* MODALS */}
                <CallModal
                    show={showCallModal}
                    onClose={() => setShowCallModal(false)}
                    contact={company}
                    onInitiateCall={handleCall}
                />

                <EmailComposer
                    show={showEmailModal}
                    onClose={() => setShowEmailModal(false)}
                    onSend={handleEmail}
                    defaultTo={company.email}
                    companyName={company.name}
                    existingAttachments={company.attachments}
                />

                <TaskModal
                    show={showTaskModal}
                    onClose={() => setShowTaskModal(false)}
                    onSave={handleAddTask}
                />

                <MeetingModal
                    show={showMeetingModal}
                    onClose={() => setShowMeetingModal(false)}
                    onSave={handleAddMeeting}
                    companyName={company.name}
                />

                <NoteModal
                    show={showNoteModal}
                    onClose={() => setShowNoteModal(false)}
                    onSave={handleAddNote}
                />

            </div>
        </div>
    );
}
