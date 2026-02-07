import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import NoteModal from "../../../components/NoteModal";
import EmailComposer from "../../../components/EmailComposer";
import CallModal from "../../../components/Callmodel";
import TaskModal from "../../../components/TaskModal";
import MeetingModal from "../../../components/MeetingModel";
import { useToast } from "../../../Context/ToastContext";
import { useNotifications } from "../../../Context/NotificationContext";
import "../../../styles/dashboard.css";
import "../../../styles/components.css";

export default function LeadsProfile() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState("activity");
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showNoteModal, setShowNoteModal] = useState(false);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [showCallModal, setShowCallModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [showMeetingModal, setShowMeetingModal] = useState(false);
    const toast = useToast();
    const { addNotification } = useNotifications();

    useEffect(() => {
        const savedLeads = localStorage.getItem("crm_leads");
        if (savedLeads) {
            const leads = JSON.parse(savedLeads);
            const found = leads.find((l) => String(l.id) === String(id));
            setLead(found || null);
        } else {
            setLead(null);
        }
        setLoading(false);
    }, [id]);


    const handleAddNote = (noteContent) => {
        const newNote = {
            id: Date.now(),
            content: noteContent,
            createdAt: new Date().toISOString(),
        };


        const updatedLead = {
            ...lead,
            notes_list: [...(lead.notes_list || []), newNote],
        };


        const savedLeads = localStorage.getItem("crm_leads");
        if (savedLeads) {
            const leads = JSON.parse(savedLeads);
            const updatedLeads = leads.map((l) =>
                String(l.id) === String(id) ? updatedLead : l
            );
            localStorage.setItem("crm_leads", JSON.stringify(updatedLeads));
        }

        setLead(updatedLead);
        setShowNoteModal(false);
        toast.success("Note added successfully!");
        addNotification(`Note added to lead "${lead.name}"`, "info");
    };


    const updateLeadInStorage = (updatedLead) => {
        const savedLeads = localStorage.getItem("crm_leads");
        if (savedLeads) {
            const leads = JSON.parse(savedLeads);
            const updatedLeads = leads.map((l) =>
                String(l.id) === String(id) ? updatedLead : l
            );
            localStorage.setItem("crm_leads", JSON.stringify(updatedLeads));
        }
        setLead(updatedLead);
    };


    const handleSendEmail = async (emailData) => {
        const newEmail = {
            id: Date.now(),
            ...emailData,
            createdAt: new Date().toISOString(),
        };

        const updatedLead = {
            ...lead,
            emails_list: [...(lead.emails_list || []), newEmail],
        };

        updateLeadInStorage(updatedLead);
        setShowEmailModal(false);
        toast.success("Email sent successfully!");
        addNotification(`Email sent to "${lead.name}"`, "success");
    };


    const handleCall = async () => {
        const newCall = {
            id: Date.now(),
            phone: lead.phone,
            createdAt: new Date().toISOString(),
        };

        const updatedLead = {
            ...lead,
            calls_list: [...(lead.calls_list || []), newCall],
        };

        updateLeadInStorage(updatedLead);
        toast.success("Call logged successfully!");
        addNotification(`Call logged for "${lead.name}"`, "info");
    };


    const handleAddTask = (taskData) => {
        const newTask = {
            id: Date.now(),
            ...taskData,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        const updatedLead = {
            ...lead,
            tasks_list: [...(lead.tasks_list || []), newTask],
        };

        updateLeadInStorage(updatedLead);
        setShowTaskModal(false);
        toast.success("Task added successfully!");
        addNotification(`Task "${taskData.title || 'New task'}" created for "${lead.name}"`, "success");
    };


    const handleAddMeeting = (meetingData) => {
        const newMeeting = {
            id: Date.now(),
            ...meetingData,
            createdAt: new Date().toISOString(),
        };

        const updatedLead = {
            ...lead,
            meetings_list: [...(lead.meetings_list || []), newMeeting],
        };

        updateLeadInStorage(updatedLead);
        setShowMeetingModal(false);
        toast.success("Meeting scheduled successfully!");
        addNotification(`Meeting "${meetingData.title || 'New meeting'}" scheduled with "${lead.name}"`, "success");
    };


    const notes = lead?.notes_list || [];
    const emails = lead?.emails_list || [];
    const calls = lead?.calls_list || [];
    const tasks = lead?.tasks_list || [];
    const meetings = lead?.meetings_list || [];

    const upcomingTasks = tasks.filter(t => !t.completed).map(task => ({
        title: task.title,
        assigned: task.assignee || lead?.owner || "Unassigned",
        overdue: task.dueDate && new Date(task.dueDate) < new Date(),
        date: task.dueDate ? new Date(task.dueDate).toLocaleDateString() : new Date(task.createdAt).toLocaleDateString(),
    }));

    const activities = [
        ...notes.map((note) => ({
            type: "Note",
            title: "Note added",
            description: note.content,
            date: new Date(note.createdAt).toLocaleString(),
        })),
        ...emails.map((email) => ({
            type: "Email",
            title: `Email to ${email.to}`,
            description: email.subject,
            date: new Date(email.createdAt).toLocaleString(),
        })),
        ...calls.map((call) => ({
            type: "Call",
            title: `Call to ${call.phone || lead?.phone}`,
            description: "",
            date: new Date(call.createdAt).toLocaleString(),
        })),
        ...tasks.map((task) => ({
            type: "Task",
            title: task.title,
            description: task.completed ? "✅ Completed" : `Due: ${task.dueDate || "No date"}`,
            date: new Date(task.createdAt).toLocaleString(),
        })),
        ...meetings.map((meeting) => ({
            type: "Meeting",
            title: meeting.title,
            description: meeting.description,
            date: new Date(meeting.createdAt).toLocaleString(),
        })),
        {
            type: "Lead",
            title: `Lead created`,
            description: lead?.description || "",
            date: lead?.createdAt ? new Date(lead.createdAt).toLocaleString() : "-",
        },
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (loading) {
        return (
            <div className="dashboard">
                <Sidebar />
                <div className="main-content">
                    <Topbar />
                    <div className="container-fluid px-4 py-4 text-center">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!lead) {
        return (
            <div className="dashboard">
                <Sidebar />
                <div className="main-content">
                    <Topbar />
                    <div className="container-fluid px-4 py-4 text-center">
                        <h4>Lead not found</h4>
                        <button
                            className="btn btn-primary mt-3"
                            onClick={() => navigate("/leads")}
                        >
                            Back to Leads
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard" style={{ height: "100vh", overflow: "hidden" }}>
            <Sidebar />

            <div className="main-content" style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <Topbar />

                <div className="container-fluid px-4 py-3" style={{ flex: 1, overflow: "hidden" }}>

                    <div className="row g-4" style={{ height: "100%" }}>


                        <div className="col-lg-4" style={{ height: "100%" }}>

                            <div className="card border-0 shadow-lg p-4" style={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
                                borderRadius: "16px"
                            }}>


                                <div>
                                    <button
                                        className="btn btn-link text-decoration-none p-0 mb-3 d-flex align-items-center"
                                        onClick={() => navigate("/leads")}
                                        style={{ color: "#6366f1", fontWeight: "500", fontSize: "13px" }}
                                    >
                                        <i className="bi bi-arrow-left me-2"></i> Back to Leads
                                    </button>


                                    <div className="text-center mb-4">
                                        <div
                                            style={{
                                                width: 80,
                                                height: 80,
                                                borderRadius: "50%",
                                                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "28px",
                                                fontWeight: "bold",
                                                color: "#fff",
                                                margin: "0 auto 12px",
                                                boxShadow: "0 8px 24px rgba(99, 102, 241, 0.35)"
                                            }}
                                        >
                                            {lead.name?.charAt(0)?.toUpperCase() || "?"}
                                        </div>
                                        <h5 className="fw-bold mb-1" style={{ color: "#1e293b" }}>{lead.name}</h5>
                                        <div style={{ color: "#6366f1", fontSize: "14px" }}>{lead.email}</div>
                                    </div>


                                    <div className="d-flex justify-content-between gap-2 mb-4">
                                        {[
                                            { icon: "bi-sticky-fill", label: "Note", onClick: () => setShowNoteModal(true), color: "#f59e0b" },
                                            { icon: "bi-envelope-fill", label: "Email", onClick: () => setShowEmailModal(true), color: "#3b82f6" },
                                            { icon: "bi-telephone-fill", label: "Call", onClick: () => setShowCallModal(true), color: "#10b981" },
                                            { icon: "bi-check2-square", label: "Task", onClick: () => setShowTaskModal(true), color: "#8b5cf6" },
                                            { icon: "bi-calendar-event-fill", label: "Meet", onClick: () => setShowMeetingModal(true), color: "#ec4899" }
                                        ].map((btn, idx) => (
                                            <button
                                                key={idx}
                                                className="btn d-flex flex-column align-items-center py-2 px-2"
                                                style={{
                                                    flex: 1,
                                                    background: `${btn.color}15`,
                                                    border: "none",
                                                    borderRadius: "12px",
                                                    transition: "all 0.2s ease",
                                                    fontSize: "10px",
                                                    fontWeight: "500",
                                                    color: btn.color
                                                }}
                                                onClick={btn.onClick}
                                                onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                                                onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
                                            >
                                                <i className={`bi ${btn.icon} mb-1`} style={{ fontSize: "16px" }}></i>
                                                {btn.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>


                                <div style={{
                                    flex: 1,
                                    background: "#f1f5f9",
                                    borderRadius: "12px",
                                    padding: "16px",
                                    marginBottom: "16px"
                                }}>
                                    <h6 className="fw-bold mb-3" style={{ color: "#475569", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                        <i className="bi bi-person-vcard me-2"></i>About this lead
                                    </h6>

                                    <div className="row g-3">
                                        {[
                                            { icon: "bi-envelope", label: "Email", value: lead.email },
                                            { icon: "bi-telephone", label: "Phone", value: lead.phone },
                                            { icon: "bi-geo-alt", label: "City", value: lead.city },
                                            { icon: "bi-globe", label: "Country", value: lead.country },
                                            { icon: "bi-person", label: "Owner", value: lead.owner || "No owner" }
                                        ].map((item, idx) => (
                                            <div key={idx} className="col-6">
                                                <div className="d-flex align-items-center gap-2 mb-1">
                                                    <i className={`bi ${item.icon}`} style={{ color: "#6366f1", fontSize: "12px" }}></i>
                                                    <span style={{ color: "#94a3b8", fontSize: "11px", textTransform: "uppercase" }}>{item.label}</span>
                                                </div>
                                                <div style={{ color: "#334155", fontSize: "13px", fontWeight: "500" }} className="text-truncate">
                                                    {item.value || "-"}
                                                </div>
                                            </div>
                                        ))}
                                        <div className="col-6">
                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                <i className="bi bi-flag" style={{ color: "#6366f1", fontSize: "12px" }}></i>
                                                <span style={{ color: "#94a3b8", fontSize: "11px", textTransform: "uppercase" }}>Status</span>
                                            </div>
                                            <span
                                                className="badge"
                                                style={{
                                                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                                    fontSize: "11px",
                                                    padding: "5px 10px",
                                                    borderRadius: "6px"
                                                }}
                                            >
                                                {lead.status || "New"}
                                            </span>
                                        </div>
                                    </div>
                                </div>


                                <div style={{
                                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                    borderRadius: "12px",
                                    padding: "14px 16px",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}>
                                    <div>
                                        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "11px", textTransform: "uppercase" }}>
                                            <i className="bi bi-calendar3 me-1"></i> Created
                                        </div>
                                        <div style={{ color: "#fff", fontWeight: "600", fontSize: "14px" }}>
                                            {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "-"}
                                        </div>
                                    </div>
                                    <div style={{
                                        width: "40px",
                                        height: "40px",
                                        background: "rgba(255,255,255,0.2)",
                                        borderRadius: "10px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        <i className="bi bi-clock-history" style={{ color: "#fff", fontSize: "18px" }}></i>
                                    </div>
                                </div>

                            </div>
                        </div>


                        <div className="col-lg-8" style={{ height: "100%", overflow: "hidden" }}>
                            <div className="card border-0 shadow-sm p-3" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                                <div className="d-flex justify-content-between mb-3">
                                    <div className="input-group" style={{ maxWidth: 400 }}>
                                        <span className="input-group-text bg-white">
                                            <i className="bi bi-search"></i>
                                        </span>
                                        <input
                                            className="form-control"
                                            placeholder="Search activities"
                                        />
                                    </div>

                                    <button className="btn btn-primary">
                                        Convert
                                    </button>
                                </div>

                                <ul className="nav nav-tabs mb-3">
                                    {["activity", "notes", "emails", "calls", "tasks", "meetings"].map(
                                        (tab) => (
                                            <li key={tab} className="nav-item">
                                                <button
                                                    className={`nav-link ${activeTab === tab ? "active" : ""
                                                        }`}
                                                    onClick={() => setActiveTab(tab)}
                                                >
                                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                                </button>
                                            </li>
                                        )
                                    )}
                                </ul>


                                <div style={{ flex: 1, overflowY: "auto" }}>
                                    {activeTab === "activity" && (
                                        <>
                                            <h6 className="fw-bold mb-3">Upcoming</h6>

                                            {upcomingTasks.map((task, index) => (
                                                <div
                                                    key={index}
                                                    className="card p-3 mb-3 border"
                                                >
                                                    <div className="d-flex justify-content-between">
                                                        <div>
                                                            <strong>
                                                                Task assigned to {task.assigned}
                                                            </strong>
                                                            <div className="text-primary">
                                                                {task.title}
                                                            </div>
                                                        </div>

                                                        {task.overdue && (
                                                            <div className="text-danger small">
                                                                Overdue · {task.date}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}

                                            <h6 className="fw-bold mt-4 mb-3">Activity History</h6>

                                            {activities.map((a, i) => (
                                                <div key={i} className="card p-3 mb-3 border">
                                                    <div className="d-flex justify-content-between">
                                                        <div>
                                                            <span className="badge bg-secondary me-2">{a.type}</span>
                                                            <strong>{a.title}</strong>
                                                            {a.description && (
                                                                <div className="text-muted small mt-1">
                                                                    {a.description}
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="text-muted small">
                                                            {a.date}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                    )}

                                    {activeTab === "notes" && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h6 className="fw-bold mb-0">Notes ({notes.length})</h6>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => setShowNoteModal(true)}
                                                >
                                                    <i className="bi bi-plus-lg me-1"></i>
                                                    Add Note
                                                </button>
                                            </div>

                                            {notes.length === 0 ? (
                                                <div className="text-center py-5 text-muted">
                                                    <i className="bi bi-sticky fs-1 mb-3 d-block"></i>
                                                    <p>No notes yet</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => setShowNoteModal(true)}
                                                    >
                                                        Add your first note
                                                    </button>
                                                </div>
                                            ) : (
                                                notes.slice().reverse().map((note) => (
                                                    <div key={note.id} className="card p-3 mb-3 border">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <i className="bi bi-sticky text-warning me-2"></i>
                                                                <div
                                                                    className="mt-2"
                                                                    dangerouslySetInnerHTML={{ __html: note.content }}
                                                                />
                                                            </div>
                                                            <div className="text-muted small">
                                                                {new Date(note.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </>
                                    )}

                                    {activeTab === "emails" && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h6 className="fw-bold mb-0">Emails ({emails.length})</h6>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => setShowEmailModal(true)}
                                                >
                                                    <i className="bi bi-plus-lg me-1"></i>
                                                    Compose Email
                                                </button>
                                            </div>

                                            {emails.length === 0 ? (
                                                <div className="text-center py-5 text-muted">
                                                    <i className="bi bi-envelope fs-1 mb-3 d-block"></i>
                                                    <p>No emails yet</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => setShowEmailModal(true)}
                                                    >
                                                        Send your first email
                                                    </button>
                                                </div>
                                            ) : (
                                                emails.slice().reverse().map((email) => (
                                                    <div key={email.id} className="card p-3 mb-3 border">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <i className="bi bi-envelope text-primary me-2"></i>
                                                                <strong>To: {email.to}</strong>
                                                                <div className="fw-semibold mt-1">{email.subject}</div>
                                                                <div
                                                                    className="text-muted small mt-1"
                                                                    dangerouslySetInnerHTML={{ __html: email.body?.substring(0, 100) + "..." }}
                                                                />
                                                            </div>
                                                            <div className="text-muted small">
                                                                {new Date(email.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </>
                                    )}

                                    {activeTab === "calls" && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h6 className="fw-bold mb-0">Calls ({calls.length})</h6>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => setShowCallModal(true)}
                                                >
                                                    <i className="bi bi-telephone me-1"></i>
                                                    Make a Call
                                                </button>
                                            </div>

                                            {calls.length === 0 ? (
                                                <div className="text-center py-5 text-muted">
                                                    <i className="bi bi-telephone fs-1 mb-3 d-block"></i>
                                                    <p>No calls yet</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => setShowCallModal(true)}
                                                    >
                                                        Make your first call
                                                    </button>
                                                </div>
                                            ) : (
                                                calls.slice().reverse().map((call) => (
                                                    <div key={call.id} className="card p-3 mb-3 border">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <i className="bi bi-telephone-outbound text-success me-2"></i>
                                                                <strong>Called {call.phone || lead?.phone}</strong>
                                                            </div>
                                                            <div className="text-muted small">
                                                                {new Date(call.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </>
                                    )}

                                    {activeTab === "tasks" && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h6 className="fw-bold mb-0">Tasks ({tasks.length})</h6>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => setShowTaskModal(true)}
                                                >
                                                    <i className="bi bi-plus-lg me-1"></i>
                                                    Add Task
                                                </button>
                                            </div>

                                            {tasks.length === 0 ? (
                                                <div className="text-center py-5 text-muted">
                                                    <i className="bi bi-check2-square fs-1 mb-3 d-block"></i>
                                                    <p>No tasks yet</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => setShowTaskModal(true)}
                                                    >
                                                        Add your first task
                                                    </button>
                                                </div>
                                            ) : (
                                                tasks.slice().reverse().map((task) => (
                                                    <div key={task.id} className="card p-3 mb-3 border">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <i className={`bi bi-${task.completed ? 'check-circle-fill text-success' : 'circle'} me-2`}></i>
                                                                <strong className={task.completed ? 'text-decoration-line-through text-muted' : ''}>{task.title}</strong>
                                                                <div className="text-muted small mt-1">
                                                                    {task.assignee && <span>Assigned to: {task.assignee} • </span>}
                                                                    {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
                                                                    {task.priority && <span className={`badge ms-2 bg-${task.priority === 'High' || task.priority === 'Urgent' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'secondary'}`}>{task.priority}</span>}
                                                                </div>
                                                            </div>
                                                            <div className="text-muted small">
                                                                {new Date(task.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </>
                                    )}

                                    {activeTab === "meetings" && (
                                        <>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <h6 className="fw-bold mb-0">Meetings ({meetings.length})</h6>
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    onClick={() => setShowMeetingModal(true)}
                                                >
                                                    <i className="bi bi-plus-lg me-1"></i>
                                                    Schedule Meeting
                                                </button>
                                            </div>

                                            {meetings.length === 0 ? (
                                                <div className="text-center py-5 text-muted">
                                                    <i className="bi bi-calendar-event fs-1 mb-3 d-block"></i>
                                                    <p>No meetings yet</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => setShowMeetingModal(true)}
                                                    >
                                                        Schedule your first meeting
                                                    </button>
                                                </div>
                                            ) : (
                                                meetings.slice().reverse().map((meeting) => (
                                                    <div key={meeting.id} className="card p-3 mb-3 border">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <i className="bi bi-calendar-event text-info me-2"></i>
                                                                <strong>{meeting.title}</strong>
                                                                <div className="text-muted small mt-1">
                                                                    <i className="bi bi-clock me-1"></i>
                                                                    {meeting.date && new Date(meeting.date).toLocaleString()}
                                                                    <span className="ms-2">• {meeting.duration} min</span>
                                                                    <span className={`badge ms-2 ${meeting.type === 'online' ? 'bg-primary' : 'bg-secondary'}`}>
                                                                        {meeting.type === 'online' ? 'Online' : 'In-Person'}
                                                                    </span>
                                                                </div>
                                                                {meeting.description && (
                                                                    <div
                                                                        className="text-muted small mt-2"
                                                                        dangerouslySetInnerHTML={{ __html: meeting.description }}
                                                                    />
                                                                )}
                                                            </div>
                                                            <div className="text-muted small">
                                                                Created: {new Date(meeting.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <NoteModal
                    show={showNoteModal}
                    onClose={() => setShowNoteModal(false)}
                    onSave={handleAddNote}
                />

                <EmailComposer
                    show={showEmailModal}
                    onClose={() => setShowEmailModal(false)}
                    onSend={handleSendEmail}
                    defaultTo={lead?.email || ""}
                    companyName={lead?.name || ""}
                />

                <CallModal
                    show={showCallModal}
                    onClose={() => setShowCallModal(false)}
                    contact={{ name: lead?.name, phone: lead?.phone }}
                    onInitiateCall={handleCall}
                    onEndCall={() => { }}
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
                    companyName={lead?.name || ""}
                />
            </div>
        </div>
    );
}
