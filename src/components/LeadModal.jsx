import { useState } from "react";

export default function LeadModal({
    show,
    onClose,
    onSave,
    form,
    setForm,
    isEdit,
}) {
    if (!show) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        setForm({ ...form, attachments: files });
    };

    const handleSubmit = () => {
        if (!form.name.trim()) return;
        onSave();
    };

    return (
        <div
            className="modal-backdrop-custom"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="modal-container">
                <div className="modal-header-custom">
                    <h5 className="modal-header-title">
                        {isEdit ? "Edit Lead" : "Create Lead"}
                    </h5>
                    <button
                        type="button"
                        className="btn-close"
                        onClick={onClose}
                        aria-label="Close"
                    ></button>
                </div>

                <div className="modal-body-custom">
                    <h6 className="modal-section-title">Basic Information</h6>

                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label small fw-medium">
                                Lead Name <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter lead name"
                                value={form.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label small fw-medium">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="lead@example.com"
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label small fw-medium">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                className="form-control"
                                placeholder="+91 98765 43210"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label small fw-medium">Status</label>
                            <select
                                name="status"
                                className="form-select"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="New">New</option>
                                <option value="Open">Open</option>
                                <option value="Converted">Converted</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>
                    </div>

                    <h6 className="modal-section-title">Location</h6>

                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label small fw-medium">City</label>
                            <input
                                type="text"
                                name="city"
                                className="form-control"
                                placeholder="Enter city"
                                value={form.city}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label small fw-medium">Country</label>
                            <input
                                type="text"
                                name="country"
                                className="form-control"
                                placeholder="Enter country"
                                value={form.country}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <h6 className="modal-section-title">Ownership</h6>

                    <div className="mb-4">
                        <label className="form-label small fw-medium">Owner</label>
                        <input
                            type="text"
                            name="owner"
                            className="form-control"
                            placeholder="Enter owner name"
                            value={form.owner || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <h6 className="modal-section-title">Description</h6>

                    <div className="mb-4">
                        <textarea
                            name="description"
                            className="form-control"
                            rows="3"
                            placeholder="Enter lead description..."
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <h6 className="modal-section-title">Internal Notes</h6>

                    <div className="mb-4">
                        <textarea
                            name="notes"
                            className="form-control"
                            rows="3"
                            placeholder="Add internal notes..."
                            value={form.notes}
                            onChange={handleChange}
                        />
                    </div>

                    <h6 className="modal-section-title">Attachments</h6>

                    <div className="upload-area">
                        <i className="bi bi-cloud-upload text-muted" style={{ fontSize: "32px" }}></i>
                        <p className="text-muted mb-2 small">
                            Drag & drop files here, or click to browse
                        </p>
                        <input
                            type="file"
                            multiple
                            className="form-control form-control-sm"
                            style={{ maxWidth: "300px", margin: "0 auto" }}
                            onChange={handleFileUpload}
                        />
                    </div>
                </div>

                <div className="modal-footer-custom">
                    <button
                        className="btn btn-outline-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={!form.name.trim()}
                    >
                        <i className={`bi ${isEdit ? 'bi-check-lg' : 'bi-plus-lg'} me-1`}></i>
                        {isEdit ? "Update Lead" : "Create Lead"}
                    </button>
                </div>
            </div>
        </div>
    );
}
