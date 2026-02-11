import { useState } from "react";
import FormField from "./FormField";
import RichTextEditor from "./RichTextEditor";
import "../styles/components.css";

export default function MeetingModal({
    show,
    onClose,
    onSave,
    companyName = "",
}) {
    const [form, setForm] = useState({
        title: "",
        date: "",
        duration: "30", // minutes
        type: "online", // online, in-person
        description: "",
        organizer: "You", // In a real app, from auth user
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.title.trim()) newErrors.title = "Meeting title is required";
        if (!form.date) newErrors.date = "Date and time are required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            onSave(form);
            setForm({
                title: "",
                date: "",
                duration: "30",
                type: "online",
                description: "",
                organizer: "You",
            });
        }
    };

    if (!show) return null;

    return (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="bi bi-calendar-plus me-2"></i>
                            Schedule Meeting
                            {companyName && <span className="text-muted ms-2">with {companyName}</span>}
                        </h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body">
                        <FormField
                            label="Meeting Title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g., Product Demo, Contract Review"
                            required
                            error={errors.title}
                        />

                        <div className="row">
                            <div className="col-md-7">
                                <FormField
                                    label="Date & Time"
                                    name="date"
                                    type="datetime-local"
                                    value={form.date}
                                    onChange={handleChange}
                                    required
                                    error={errors.date}
                                />
                            </div>
                            <div className="col-md-5">
                                <div className="form-field">
                                    <label className="form-label">Duration</label>
                                    <select
                                        className="form-select"
                                        name="duration"
                                        value={form.duration}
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
                        </div>

                        <div className="form-field">
                            <label className="form-label">Meeting Type</label>
                            <div className="d-flex gap-3">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="type"
                                        value="online"
                                        checked={form.type === "online"}
                                        onChange={handleChange}
                                        id="type-online"
                                    />
                                    <label className="form-check-label" htmlFor="type-online">
                                        <i className="bi bi-camera-video me-1"></i>
                                        Online Meeting
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="type"
                                        value="in-person"
                                        checked={form.type === "in-person"}
                                        onChange={handleChange}
                                        id="type-person"
                                    />
                                    <label className="form-check-label" htmlFor="type-person">
                                        <i className="bi bi-people me-1"></i>
                                        In-Person
                                    </label>
                                </div>
                            </div>
                        </div>

                        <RichTextEditor
                            label="Agenda / Description"
                            value={form.description}
                            onChange={(val) => setForm({ ...form, description: val })}
                            placeholder="Enter meeting agenda..."
                        />
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            <i className="bi bi-calendar-check me-2"></i>
                            Schedule Meeting
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
