import { useState } from "react";

export default function TaskModal({ show, onClose, onSave }) {
    const [task, setTask] = useState({
        title: "",
        assignee: "",
        dueDate: "",
        priority: "Medium",
        description: "",
    });

    if (!show) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask({ ...task, [name]: value });
    };

    const handleSave = () => {
        if (task.title.trim()) {
            onSave(task);
            setTask({ title: "", assignee: "", dueDate: "", priority: "Medium", description: "" });
        }
    };

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">Add Task</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">Task Title <span className="text-danger">*</span></label>
                            <input
                                type="text"
                                name="title"
                                className="form-control"
                                placeholder="Enter task title"
                                value={task.title}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="row g-3 mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Assignee</label>
                                <input
                                    type="text"
                                    name="assignee"
                                    className="form-control"
                                    placeholder="Assign to..."
                                    value={task.assignee}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Due Date</label>
                                <input
                                    type="date"
                                    name="dueDate"
                                    className="form-control"
                                    value={task.dueDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Priority</label>
                            <select
                                name="priority"
                                className="form-select"
                                value={task.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Urgent">Urgent</option>
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                name="description"
                                className="form-control"
                                rows="3"
                                placeholder="Task description..."
                                value={task.description}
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
                            disabled={!task.title.trim()}
                        >
                            Add Task
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
