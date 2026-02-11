import { useState } from "react";
import FormField from "./FormField";
import "../styles/components.css";

export default function TaskModal({
    show,
    onClose,
    onSave,
}) {
    const [form, setForm] = useState({
        title: "",
        dueDate: "",
        assignee: "",
        priority: "Medium",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!form.title.trim()) newErrors.title = "Task title is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            onSave(form);
            setForm({
                title: "",
                dueDate: "",
                assignee: "",
                priority: "Medium",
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
                            <i className="bi bi-plus-square me-2"></i>
                            Add Task
                        </h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body">
                        <FormField
                            label="Task Title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                            error={errors.title}
                        />

                        <FormField
                            label="Due Date"
                            name="dueDate"
                            type="date"
                            value={form.dueDate}
                            onChange={handleChange}
                            placeholder="Select due date"
                        />

                        <FormField
                            label="Assignee"
                            name="assignee"
                            value={form.assignee}
                            onChange={handleChange}
                            placeholder="Enter assignee name"
                        />

                        <div className="form-field">
                            <label className="form-label">Priority</label>
                            <select
                                className="form-select"
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Urgent">Urgent</option>
                            </select>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            <i className="bi bi-plus-lg me-2"></i>
                            Add Task
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
