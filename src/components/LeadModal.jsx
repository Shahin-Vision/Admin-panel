import { useState } from "react";

export default function LeadModal({
    show,
    onClose,
    onSave,
    form,
    setForm,
    isEdit,
}) {
    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};
        if (!form.name.trim()) newErrors.name = "Lead Name is required";
        if (form.email && !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        onSave();
    };

    if (!show) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        if (errors[name]) setErrors({ ...errors, [name]: "" });
    };

    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        setForm({ ...form, attachments: files });
    };

    return (
        <div
            className="modal-backdrop-custom"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                zIndex: 1050,
                display: "flex",
                justifyContent: "flex-end",
                paddingTop: "70px",
                paddingRight: "20px",
                paddingBottom: "20px"
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                className="modal-container"
                style={{
                    width: "100%",
                    maxWidth: "600px",
                    height: "calc(100vh - 90px)",
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    animation: "slideInRight 0.3s ease"
                }}
            >


                <div
                    style={{
                        padding: "20px 24px",
                        borderBottom: "1px solid #e5e7eb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}
                >
                    <h5 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#111827" }}>
                        {isEdit ? "Edit Lead" : "Create Lead"}
                    </h5>
                    <button
                        type="button"
                        className="btn-close"
                        onClick={onClose}
                        aria-label="Close"
                    ></button>
                </div>


                <div
                    className="modal-body"
                    style={{
                        padding: "24px",
                        overflowY: "auto",
                        flex: 1
                    }}
                >


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Basic Information</h6>

                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label small fw-medium">
                                Lead Name <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                placeholder="Enter lead name"
                                value={form.name}
                                onChange={handleChange}
                            />
                            {errors.name && <div className="text-danger small">{errors.name}</div>}
                        </div>

                        <div className="col-md-6">
                            <label className="form-label small fw-medium">Email</label>
                            <input
                                type="email"
                                name="email"
                                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                placeholder="lead@example.com"
                                value={form.email}
                                onChange={handleChange}
                            />
                            {errors.email && <div className="text-danger small">{errors.email}</div>}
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


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Location</h6>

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


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Ownership</h6>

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


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Description</h6>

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


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Internal Notes</h6>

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


                    <h6 className="fw-bold mb-3" style={{ color: "#374151" }}>Attachments</h6>

                    <div
                        className="text-center rounded"
                        style={{
                            border: "2px dashed #d1d5db",
                            padding: "24px",
                            backgroundColor: "#f9fafb"
                        }}
                    >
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

                <div
                    style={{
                        padding: "16px 24px",
                        borderTop: "1px solid #e5e7eb",
                        backgroundColor: "#f9fafb",
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: "12px"
                    }}
                >
                    <button
                        className="btn btn-outline-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                    >
                        <i className={`bi ${isEdit ? 'bi-check-lg' : 'bi-plus-lg'} me-1`}></i>
                        {isEdit ? "Update Lead" : "Create Lead"}
                    </button>
                </div>

            </div>
        </div>
    );
}

