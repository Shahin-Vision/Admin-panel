import { useState } from "react";

export default function EmailComposer({ show, onClose, onSend, defaultTo = "", companyName = "" }) {
    const [email, setEmail] = useState({
        to: defaultTo,
        subject: "",
        body: "",
    });

    if (!show) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmail({ ...email, [name]: value });
    };

    const handleSend = () => {
        if (email.to.trim() && email.subject.trim()) {
            onSend(email);
            setEmail({ to: defaultTo, subject: "", body: "" });
        }
    };

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">Compose Email</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">To</label>
                            <input
                                type="email"
                                name="to"
                                className="form-control"
                                placeholder="recipient@example.com"
                                value={email.to}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                className="form-control"
                                placeholder="Email subject"
                                value={email.subject}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Message</label>
                            <textarea
                                name="body"
                                className="form-control"
                                rows="8"
                                placeholder="Write your message..."
                                value={email.body}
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
                            onClick={handleSend}
                            disabled={!email.to.trim() || !email.subject.trim()}
                        >
                            <i className="bi bi-send me-1"></i>
                            Send Email
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
