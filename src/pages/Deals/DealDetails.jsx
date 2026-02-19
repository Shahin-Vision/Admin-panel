import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import NoteModal from "../../components/NoteModal";
import EmailComposer from "../../components/EmailComposer";
import CallModal from "../../components/Callmodel";
import TaskModal from "../../components/TaskModal";
import MeetingModal from "../../components/MeetingModel";
import "../../styles/deals.css";

const STAGES = [
  "Appointment Scheduled",
  "Qualified to Buy",
  "Presentation Scheduled",
  "Decision Maker Bought In",
  "Contract Sent",
  "Closed Won",
  "Closed Lost",
];

export default function DealDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [deal, setDeal] = useState(state?.deal || null);
  const [activeTab, setActiveTab] = useState("activity");

  const [showNoteModal,    setShowNoteModal]    = useState(false);
  const [showEmailModal,   setShowEmailModal]   = useState(false);
  const [showCallModal,    setShowCallModal]    = useState(false);
  const [showTaskModal,    setShowTaskModal]    = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);

  if (!deal) {
    return (
      <div className="deal-details-page">
        <Sidebar />
        <Topbar />
        <div className="deal-details-main">
          <div className="deal-empty-state">
            <h4>No deal data found</h4>
            <button onClick={() => navigate("/deals")}>Back to Deals</button>
          </div>
        </div>
      </div>
    );
  }

  const actionBtns = [
    { icon: "bi-sticky",          label: "Note",    onClick: () => setShowNoteModal(true) },
    { icon: "bi-envelope",        label: "Email",   onClick: () => setShowEmailModal(true) },
    { icon: "bi-telephone",       label: "Call",    onClick: () => setShowCallModal(true) },
    { icon: "bi-check2-square",   label: "Task",    onClick: () => setShowTaskModal(true) },
    { icon: "bi-calendar-event",  label: "Meeting", onClick: () => setShowMeetingModal(true) },
  ];

  const tabs = ["activity", "notes", "emails", "calls", "tasks", "meetings"];

  return (
    <div className="deal-details-page">
      <Sidebar />
      <Topbar />

      <div className="deal-details-main">

        {/* Back */}
        <button className="deal-back-link" onClick={() => navigate("/deals")}>
          <i className="bi bi-chevron-left"></i> Deals
        </button>

        {/* MASTER CARD */}
        <div className="deal-master-card">
          <div className="deal-details-content">

            {/* ── LEFT ── */}
            <div className="deal-left-col">

              <h2 className="deal-detail-name">{deal.name}</h2>

              <p className="deal-detail-amount">
                Amount : <strong>{deal.amount}</strong>
              </p>

              <div className="deal-detail-stage">
                Stage :
                <select
                  className="deal-stage-inline-select"
                  defaultValue={deal.stage}
                  onChange={(e) => setDeal({ ...deal, stage: e.target.value })}
                >
                  {STAGES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Action strip */}
              <div className="deal-strip">
                {actionBtns.map((btn, idx) => (
                  <button key={idx} className="deal-strip-btn" onClick={btn.onClick}>
                    <div className="deal-strip-icon">
                      <i className={`bi ${btn.icon}`}></i>
                    </div>
                    <span>{btn.label}</span>
                  </button>
                ))}
              </div>

              {/* About */}
              <div className="deal-about-box">
                <div className="deal-about-heading">
                  <span>About this Deal</span>
                  <i className="bi bi-pencil"></i>
                </div>

                <div className="deal-about-item">
                  <div className="deal-about-item-label">Deal Owner</div>
                  <div className="deal-about-item-value">{deal.owner}</div>
                </div>

                <div className="deal-about-item">
                  <div className="deal-about-item-label">Priority</div>
                  <div className="deal-about-item-value">{deal.priority}</div>
                </div>

                <div className="deal-about-item">
                  <div className="deal-about-item-label">Created Date</div>
                  <div className="deal-about-item-value">
                    {new Date(deal.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

            </div>

            {/* ── CENTER ── */}
            <div className="deal-center-col">

              <div className="deal-center-search">
                <i className="bi bi-search"></i>
                <input placeholder="Search activities" />
              </div>

              <div className="deal-nav-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    className={`deal-nav-tab ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="deal-tab-body">
                <div className="deal-section-title">Upcoming</div>

                <div className="deal-activity-card">
                  <div className="deal-activity-row">
                    <div style={{ flex: 1 }}>
                      <div className="deal-activity-title">Deal activity</div>
                      <div className="deal-activity-sub">
                        <strong>Maria Johnson</strong> moved deal to Appointment scheduled.
                      </div>
                    </div>
                    <div className="deal-activity-time">June 24, 2025 at 5:30PM</div>
                  </div>
                </div>

                <div className="deal-activity-card">
                  <div className="deal-creator-line">
                    This deal was created by <strong>Maria Johnson</strong>{" "}
                    Jun 23, 2025 at 11:22 AM
                  </div>
                </div>
              </div>

            </div>

            {/* ── RIGHT ── */}
            <div className="deal-right-col">

              <div className="deal-ai-box">
                <div className="deal-ai-box-header">
                  <i className="bi bi-stars"></i>
                  <h6>AI Deal Summary</h6>
                </div>
                <p>
                  There are no activities associated with this lead and further
                  details are needed to provide a comprehensive summary.
                </p>
              </div>

              <div className="deal-attach-box">
                <div className="deal-attach-box-header">
                  <span className="deal-attach-box-title">
                    <i className="bi bi-chevron-down" style={{ color: "#6366f1", fontSize: 12 }}></i>
                    Attachments
                  </span>
                  <button className="deal-attach-add-btn">+ Add</button>
                </div>
                <p className="deal-attach-empty">
                  See the files attached to your activities or uploaded to this record.
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Modals */}
      <NoteModal    show={showNoteModal}    onClose={() => setShowNoteModal(false)} />
      <EmailComposer show={showEmailModal}  onClose={() => setShowEmailModal(false)} />
      <CallModal    show={showCallModal}    onClose={() => setShowCallModal(false)} />
      <TaskModal    show={showTaskModal}    onClose={() => setShowTaskModal(false)} />
      <MeetingModal show={showMeetingModal} onClose={() => setShowMeetingModal(false)} />
    </div>
  );
}