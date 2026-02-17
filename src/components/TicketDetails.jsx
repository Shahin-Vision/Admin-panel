import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "../styles/tickets.css";

export default function TicketDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const ticket = state?.ticket;

  if (!ticket) {
    return <h3>No ticket data found</h3>;
  }

  return (
    <div className="tickets-page">
      <Sidebar />

      <div className="tickets-card">
        <Topbar />

        <div className="ticket-details-layout">

          {/* LEFT SECTION */}
          <div className="left-section">
            <div
              style={{ cursor: "pointer", marginBottom: "10px" }}
              onClick={() => navigate("/tickets")}
            >
              ← Tickets
            </div>

            <h2>{ticket.name}</h2>
            <p>Status: {ticket.status}</p>

            <div className="about-box">
              <h4>About this Ticket</h4>
              <p><strong>Owner:</strong> {ticket.owner}</p>
              <p><strong>Priority:</strong> {ticket.priority}</p>
              <p><strong>Source:</strong> {ticket.source}</p>
              <p><strong>Created:</strong> {ticket.createdAt}</p>
            </div>
          </div>

          {/* CENTER SECTION */}
          <div className="center-section">
            <div className="tabs">
              <span className="active">Activity</span>
              <span>Notes</span>
              <span>Emails</span>
              <span>Calls</span>
              <span>Tasks</span>
              <span>Meetings</span>
            </div>

            <div className="activity-box">
              <h4>Upcoming</h4>
              <div className="activity-item">
                <p>Ticket created</p>
                <span>{ticket.createdAt}</span>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="right-section">
            <div className="ai-box">
              <h4>AI Ticket Summary</h4>
              <p>
                The ticket titled "{ticket.name}" is currently {ticket.status}.
                It is marked as {ticket.priority} priority and assigned to {ticket.owner}.
              </p>
            </div>

            <div className="attachment-box">
              <h4>Attachments</h4>
              <p>No files uploaded.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
