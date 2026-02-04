import { useState } from "react";

export default function MeetingModal({ show, onClose, onSave, companyName = "" }) {
    const [meeting, setMeeting] = useState({
        title: "",
        date: "",
        duration: 30,
        type: "online",
        description: "",
    });

    if (!show) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMeeting({ ...meeting, [name]: value });
    };

    const handleSave = () => {
        if (meeting.title.trim() && meeting.date) {
            onSave(meeting);
            setMeeting({ title: "", date: "", duration: 30, type: "online", description: "" });
        }
    };

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">Schedule Meeting</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">Meeting Title <span className="text-danger">*</span></label>
                            <input
                                type="text"
                                name="title"
                                className="form-control"
                                placeholder="Enter meeting title"
                                value={meeting.title}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="row g-3 mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Date & Time <span className="text-danger">*</span></label>
                                <input
                                    type="datetime-local"
                                    name="date"
                                    className="form-control"
                                    value={meeting.date}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Duration (minutes)</label>
                                <select
                                    name="duration"
                                    className="form-select"
                                    value={meeting.duration}
                                    onChange={handleChange}
                                >
                                    <option value="15">15 min</option>
                                    <option value="30">30 min</option>
                                    <option value="45">45 min</option>
                                    <option value="60">1 hour</option>
                                    <option value="90">1.5 hours</option>
                                    <option value="120">2 hours</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Meeting Type</label>
                            <div className="d-flex gap-3">
                                <div className="form-check">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="online"
                                        className="form-check-input"
                                        checked={meeting.type === "online"}
                                        onChange={handleChange}
                                    />
                                    <label className="form-check-label">Online</label>
                                </div>
                                <div className="form-check">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="in-person"
                                        className="form-check-input"
                                        checked={meeting.type === "in-person"}
                                        onChange={handleChange}
                                    />
                                    <label className="form-check-label">In-Person</label>
                                </div>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                name="description"
                                className="form-control"
                                rows="3"
                                placeholder="Meeting agenda or notes..."
                                value={meeting.description}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div className="modal-footer border-0">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleSave}
                            disabled={!meeting.title.trim() || !meeting.date}
                        >
                            Schedule Meeting
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
