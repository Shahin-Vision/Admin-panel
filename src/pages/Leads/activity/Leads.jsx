import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import LeadModal from "../../../components/LeadModal";
import ConfirmModal from "../../../components/ConfirmModel";
import { useToast } from "../../../Context/ToastContext";
import { useNotifications } from "../../../Context/NotificationContext";
import "../../../styles/dashboard.css";
import "../../../styles/components.css";



export default function Leads() {
    const navigate = useNavigate();
    const toast = useToast();
    const { addNotification } = useNotifications();
    const fileInputRef = useRef(null);

    const [leads, setLeads] = useState(() => {
        const savedLeads = localStorage.getItem("crm_leads");
        return savedLeads ? JSON.parse(savedLeads) : [];
    });

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    useEffect(() => {
        localStorage.setItem("crm_leads", JSON.stringify(leads));
    }, [leads]);

    const [filters, setFilters] = useState({
        owner: "",
        city: "",
        status: "",
    });

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [leadToDelete, setLeadToDelete] = useState(null);

    const [selectedLeads, setSelectedLeads] = useState([]);
    const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        status: "New",
        city: "",
        country: "",
        owner: "",
        description: "",
        notes: "",
        attachments: [],
    });

    const perPage = 5;

    const saveLead = () => {
        if (!form.name.trim()) return;

        if (editingId) {
            setLeads((prev) =>
                prev.map((l) =>
                    l.id === editingId ? { ...form, id: editingId } : l
                )
            );
            toast.success(`Lead "${form.name}" updated successfully!`);
            addNotification(`Lead "${form.name}" has been updated`, "success");
        } else {
            setLeads((prev) => [
                ...prev,
                {
                    ...form,
                    id: Date.now(),
                    createdAt: new Date(),
                },
            ]);
            toast.success(`Lead "${form.name}" created successfully!`);
            addNotification(`New lead "${form.name}" has been created`, "success");
        }

        resetModal();
    };

    const resetModal = () => {
        setForm({
            name: "",
            email: "",
            phone: "",
            status: "New",
            city: "",
            country: "",
            owner: "",
            description: "",
            notes: "",
            attachments: [],
        });
        setEditingId(null);
        setShowModal(false);
    };

    const editLead = (lead) => {
        setForm(lead);
        setEditingId(lead.id);
        setShowModal(true);
    };

    const confirmDelete = (lead) => {
        setLeadToDelete(lead);
        setShowDeleteConfirm(true);
    };

    const removeLead = () => {
        const deletedLeadName = leadToDelete.name;
        setLeads((prev) => prev.filter((l) => l.id !== leadToDelete.id));
        setShowDeleteConfirm(false);
        setLeadToDelete(null);
        setSelectedLeads((prev) => prev.filter((id) => id !== leadToDelete.id));
        toast.success(`Lead "${deletedLeadName}" deleted successfully!`);
        addNotification(`Lead "${deletedLeadName}" has been deleted`, "warning");
    };

    const toggleSelectLead = (leadId) => {
        setSelectedLeads((prev) =>
            prev.includes(leadId)
                ? prev.filter((id) => id !== leadId)
                : [...prev, leadId]
        );
    };

    const toggleSelectAll = () => {
        if (selectedLeads.length === paginated.length) {
            setSelectedLeads([]);
        } else {
            setSelectedLeads(paginated.map((l) => l.id));
        }
    };

    const handleBulkDelete = () => {
        const count = selectedLeads.length;
        setLeads((prev) => prev.filter((l) => !selectedLeads.includes(l.id)));
        setSelectedLeads([]);
        setShowBulkDeleteConfirm(false);
        toast.success(`${count} lead${count > 1 ? 's' : ''} deleted successfully!`);
        addNotification(`${count} lead${count > 1 ? 's' : ''} have been deleted`, "warning");
    };

    const handleImportClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target.result;
            const rows = text.split("\n").map(r => r.trim()).filter(r => r);

            // Assume first row is header
            if (rows.length < 2) {
                toast.error("CSV file is empty or missing data.");
                return;
            }

            const headers = rows[0].split(",").map(h => h.trim().toLowerCase());
            const newLeads = [];

            for (let i = 1; i < rows.length; i++) {
                const values = rows[i].split(",").map(v => v.trim());
                if (values.length < 1) continue;

                // Simple mapping based on index or header name matching could go here.
                // For now, let's assume standard order: Name, Email, Phone, City, Status, Owner
                // Or map by header index if headers are present

                const lead = {
                    id: Date.now() + i,
                    name: values[headers.indexOf("name")] || values[0] || "Unknown",
                    email: values[headers.indexOf("email")] || values[1] || "",
                    phone: values[headers.indexOf("phone")] || values[2] || "",
                    city: values[headers.indexOf("city")] || values[3] || "",
                    status: values[headers.indexOf("status")] || values[4] || "New",
                    owner: values[headers.indexOf("owner")] || values[5] || "Unassigned",
                    createdAt: new Date(),
                    description: "",
                    notes: "",
                    attachments: [],
                    country: ""
                };

                if (lead.name) {
                    newLeads.push(lead);
                }
            }

            if (newLeads.length > 0) {
                setLeads(prev => [...prev, ...newLeads]);
                toast.success(`${newLeads.length} leads imported successfully!`);
                addNotification(`${newLeads.length} leads have been imported`, "success");
            } else {
                toast.warning("No valid leads found in CSV.");
            }

            // Reset input so same file can be selected again if needed
            e.target.value = null;
        };
        reader.readAsText(file);
    };

    const filtered = leads.filter((l) => {
        const q = search.toLowerCase();

        const matchesSearch =
            !search ||
            l.name?.toLowerCase().includes(q) ||
            l.email?.toLowerCase().includes(q) ||
            l.city?.toLowerCase().includes(q) ||
            l.owner?.toLowerCase().includes(q);

        const matchesOwner =
            !filters.owner || l.owner?.toLowerCase().includes(filters.owner.toLowerCase());

        const matchesCity =
            !filters.city ||
            l.city?.toLowerCase() === filters.city.toLowerCase();

        const matchesStatus =
            !filters.status || l.status === filters.status;

        return (
            matchesSearch && matchesOwner && matchesCity && matchesStatus
        );
    });

    const start = (page - 1) * perPage;
    const paginated = filtered.slice(start, start + perPage);
    const totalPages = Math.ceil(filtered.length / perPage);

    const clearFilters = () => {
        setFilters({ owner: "", city: "", status: "" });
        setSearch("");
        setPage(1);
    };

    const hasActiveFilters =
        filters.owner || filters.city || filters.status || search;

    return (
        <div className="dashboard dashboard-wrapper">
            <Sidebar />

            <div className="main-content main-content-layout">
                <Topbar />

                <div className="container-fluid px-4 py-3 content-container">


                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h4 className="fw-bold mb-1 leads-title">
                                <i className="bi bi-people-fill me-2" style={{ color: "#6366f1" }}></i>
                                Leads
                            </h4>
                            <p className="text-secondary-custom mb-0 small">Manage and track your potential customers</p>
                        </div>

                        <div className="d-flex gap-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                accept=".csv"
                                onChange={handleFileChange}
                            />
                            {selectedLeads.length > 0 && (
                                <button
                                    className="btn btn-sm d-flex align-items-center gap-1"
                                    onClick={() => setShowBulkDeleteConfirm(true)}
                                    style={{
                                        background: "linear-gradient(135deg, #ef4444, #dc2626)",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "8px 16px",
                                        boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)"
                                    }}
                                >
                                    <i className="bi bi-trash"></i>
                                    Delete ({selectedLeads.length})
                                </button>
                            )}

                            <button
                                className="btn btn-sm d-flex align-items-center gap-1 btn-import-custom"
                                onClick={handleImportClick}
                            >
                                <i className="bi bi-download"></i>
                                Import
                            </button>

                            <button
                                className="btn btn-sm d-flex align-items-center gap-1 btn-create-lead"
                                onClick={() => setShowModal(true)}
                                style={{
                                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    padding: "8px 16px",
                                    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.35)"
                                }}
                            >
                                <i className="bi bi-plus-lg"></i>
                                Create Lead
                            </button>
                        </div>
                    </div>


                    <div
                        className="d-flex justify-content-between align-items-center mb-3 p-3 leads-filter-card"
                    >
                        <div className="position-relative" style={{ maxWidth: 320 }}>
                            <i className="bi bi-search position-absolute" style={{ left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}></i>
                            <input
                                className="form-control"
                                placeholder="Search by name, city, email..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                style={{
                                    paddingLeft: "40px",
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0",
                                    background: "#fff",
                                    fontSize: "14px"
                                }}
                            />
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            <input
                                type="text"
                                className="form-control form-control-sm"
                                style={{
                                    maxWidth: 150,
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0",
                                    fontSize: "13px"
                                }}
                                placeholder="Filter by owner"
                                value={filters.owner}
                                onChange={(e) =>
                                    setFilters({ ...filters, owner: e.target.value })
                                }
                            />

                            <select
                                className="form-select form-select-sm"
                                style={{
                                    maxWidth: 140,
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0",
                                    fontSize: "13px"
                                }}
                                value={filters.city}
                                onChange={(e) =>
                                    setFilters({ ...filters, city: e.target.value })
                                }
                            >
                                <option value="">All Cities</option>
                                {[...new Set(leads.map((l) => l.city).filter(Boolean))].map(
                                    (city) => (
                                        <option key={city}>{city}</option>
                                    )
                                )}
                            </select>

                            <select
                                className="form-select form-select-sm"
                                style={{
                                    maxWidth: 140,
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0",
                                    fontSize: "13px"
                                }}
                                value={filters.status}
                                onChange={(e) =>
                                    setFilters({ ...filters, status: e.target.value })
                                }
                            >
                                <option value="">All Status</option>
                                <option>New</option>
                                <option>Open</option>
                                <option>In Progress</option>
                                <option>Converted</option>
                                <option>Lost</option>
                            </select>

                            {hasActiveFilters && (
                                <button
                                    className="btn btn-sm"
                                    onClick={clearFilters}
                                    style={{
                                        background: "#fee2e2",
                                        color: "#dc2626",
                                        border: "none",
                                        borderRadius: "8px",
                                        fontSize: "13px"
                                    }}
                                >
                                    <i className="bi bi-x-lg me-1"></i>
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>


                    <div className="card border-0 shadow-sm table-card">
                        <div className="table-wrapper">
                            <table className="table align-middle mb-0 leads-table" style={{ height: "100%", tableLayout: "fixed" }}>
                                <thead style={{
                                    position: "sticky",
                                    top: 0,
                                    zIndex: 1,
                                    background: "linear-gradient(135deg, #f8fafc, #f1f5f9)"
                                }}>
                                    <tr>
                                        <th style={{ width: 40, padding: "10px 12px" }}>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                checked={paginated.length > 0 && selectedLeads.length === paginated.length}
                                                onChange={toggleSelectAll}
                                                style={{ cursor: "pointer" }}
                                            />
                                        </th>
                                        <th className="th-header">Name</th>
                                        <th className="th-header">Email</th>
                                        <th className="th-header">Phone</th>
                                        <th className="th-header">City</th>
                                        <th className="th-header">Status</th>
                                        <th className="th-header">Owner</th>
                                        <th className="th-header">Created</th>
                                        <th className="th-header">Actions</th>
                                    </tr>
                                </thead>

                                <tbody style={{ height: "100%" }}>
                                    {paginated.map((l) => (
                                        <tr
                                            key={l.id}
                                            style={{
                                                background: selectedLeads.includes(l.id) ? "#ede9fe" : "transparent",
                                                transition: "background 0.2s ease",
                                                height: `${100 / Math.max(paginated.length, 1)}%`
                                            }}
                                        >
                                            <td style={{ padding: "8px 12px" }}>
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    checked={selectedLeads.includes(l.id)}
                                                    onChange={() => toggleSelectLead(l.id)}
                                                    style={{ cursor: "pointer" }}
                                                />
                                            </td>
                                            <td
                                                style={{
                                                    cursor: "pointer",
                                                    fontWeight: "600",
                                                    color: "#6366f1",
                                                    padding: "8px 12px"
                                                }}
                                                onClick={() => navigate(`/leads/${l.id}`)}
                                            >
                                                <div className="d-flex align-items-center gap-2">
                                                    <div style={{
                                                        width: 26,
                                                        height: 26,
                                                        borderRadius: "6px",
                                                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "#fff",
                                                        fontWeight: "bold",
                                                        fontSize: "11px"
                                                    }}>
                                                        {l.name?.charAt(0)?.toUpperCase() || "?"}
                                                    </div>
                                                    {l.name}
                                                </div>
                                            </td>
                                            <td style={{ color: "#64748b", fontSize: "12px", padding: "8px 12px" }}>{l.email || "-"}</td>
                                            <td style={{ color: "#64748b", fontSize: "12px", padding: "8px 12px" }}>{l.phone || "-"}</td>
                                            <td style={{ color: "#64748b", fontSize: "12px", padding: "8px 12px" }}>{l.city || "-"}</td>
                                            <td style={{ padding: "8px 12px" }}>
                                                <span
                                                    className="badge"
                                                    style={{
                                                        background: l.status === "New" ? "#dbeafe" :
                                                            l.status === "Open" ? "#d1fae5" :
                                                                l.status === "In Progress" ? "#fef3c7" :
                                                                    l.status === "Converted" ? "#dcfce7" :
                                                                        l.status === "Lost" ? "#fee2e2" : "#f1f5f9",
                                                        color: l.status === "New" ? "#1d4ed8" :
                                                            l.status === "Open" ? "#059669" :
                                                                l.status === "In Progress" ? "#d97706" :
                                                                    l.status === "Converted" ? "#16a34a" :
                                                                        l.status === "Lost" ? "#dc2626" : "#475569",
                                                        padding: "4px 10px",
                                                        borderRadius: "4px",
                                                        fontSize: "11px",
                                                        fontWeight: "500"
                                                    }}
                                                >
                                                    {l.status}
                                                </span>
                                            </td>
                                            <td style={{ color: "#64748b", fontSize: "12px", padding: "8px 12px" }}>{l.owner || "No owner"}</td>
                                            <td style={{ color: "#64748b", fontSize: "12px", padding: "8px 12px" }}>
                                                {l.createdAt
                                                    ? new Date(l.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                                                    : "-"}
                                            </td>
                                            <td style={{ padding: "8px 12px" }}>
                                                <div className="d-flex gap-1">
                                                    <button
                                                        className="btn btn-sm"
                                                        onClick={() => editLead(l)}
                                                        style={{
                                                            background: "#ede9fe",
                                                            color: "#6366f1",
                                                            border: "none",
                                                            borderRadius: "4px",
                                                            padding: "4px 8px"
                                                        }}
                                                    >
                                                        <i className="bi bi-pencil" style={{ fontSize: "12px" }}></i>
                                                    </button>
                                                    <button
                                                        className="btn btn-sm"
                                                        onClick={() => confirmDelete(l)}
                                                        style={{
                                                            background: "#fee2e2",
                                                            color: "#dc2626",
                                                            border: "none",
                                                            borderRadius: "4px",
                                                            padding: "4px 8px"
                                                        }}
                                                    >
                                                        <i className="bi bi-trash" style={{ fontSize: "12px" }}></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {paginated.length === 0 && (
                                        <tr>
                                            <td colSpan="9" className="text-center py-5">
                                                <div style={{
                                                    width: 80,
                                                    height: 80,
                                                    borderRadius: "50%",
                                                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    margin: "0 auto 16px",
                                                    boxShadow: "0 8px 24px rgba(99, 102, 241, 0.25)"
                                                }}>
                                                    <i className="bi bi-people" style={{ fontSize: 36, color: "#fff" }}></i>
                                                </div>
                                                <h6 style={{ color: "#1e293b", fontWeight: "600" }}>No leads found</h6>
                                                <p className="text-muted small mb-3">
                                                    {hasActiveFilters ? "Try adjusting your filters" : "Create your first lead to get started"}
                                                </p>
                                                {!hasActiveFilters && (
                                                    <button
                                                        className="btn btn-sm"
                                                        onClick={() => setShowModal(true)}
                                                        style={{
                                                            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                                            color: "#fff",
                                                            border: "none",
                                                            borderRadius: "8px",
                                                            padding: "8px 20px"
                                                        }}
                                                    >
                                                        <i className="bi bi-plus-lg me-1"></i>
                                                        Create Lead
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>


                        <div
                            className="d-flex justify-content-between align-items-center py-3 px-4"
                            style={{
                                background: "#f8fafc",
                                borderTop: "1px solid #e2e8f0"
                            }}
                        >
                            <span style={{ color: "#64748b", fontSize: "13px" }}>
                                Showing <strong>{paginated.length > 0 ? start + 1 : 0}</strong> - <strong>{Math.min(start + perPage, filtered.length)}</strong> of <strong>{filtered.length}</strong> leads
                            </span>

                            <div className="d-flex align-items-center gap-2">
                                <button
                                    className="btn btn-sm d-flex align-items-center justify-content-center"
                                    disabled={page === 1}
                                    onClick={() => setPage(page - 1)}
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        background: page === 1 ? "#f1f5f9" : "#fff",
                                        border: "1px solid #e2e8f0",
                                        borderRadius: "8px",
                                        color: page === 1 ? "#94a3b8" : "#475569"
                                    }}
                                >
                                    <i className="bi bi-chevron-left"></i>
                                </button>

                                <span
                                    style={{
                                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                        color: "#fff",
                                        padding: "8px 16px",
                                        borderRadius: "8px",
                                        fontSize: "13px",
                                        fontWeight: "600"
                                    }}
                                >
                                    {page} / {totalPages || 1}
                                </span>

                                <button
                                    className="btn btn-sm d-flex align-items-center justify-content-center"
                                    disabled={page === totalPages || totalPages === 0}
                                    onClick={() => setPage(page + 1)}
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        background: (page === totalPages || totalPages === 0) ? "#f1f5f9" : "#fff",
                                        border: "1px solid #e2e8f0",
                                        borderRadius: "8px",
                                        color: (page === totalPages || totalPages === 0) ? "#94a3b8" : "#475569"
                                    }}
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <LeadModal
                show={showModal}
                onClose={resetModal}
                onSave={saveLead}
                form={form}
                setForm={setForm}
                isEdit={!!editingId}
            />

            <ConfirmModal
                show={showDeleteConfirm}
                title="Delete Lead"
                message={`Are you sure you want to delete "${leadToDelete?.name}"?`}
                confirmText="Delete"
                type="danger"
                onConfirm={removeLead}
                onCancel={() => setShowDeleteConfirm(false)}
            />

            <ConfirmModal
                show={showBulkDeleteConfirm}
                title="Delete Selected Leads"
                message={`Are you sure you want to delete ${selectedLeads.length} selected lead${selectedLeads.length > 1 ? 's' : ''}? This action cannot be undone.`}
                confirmText={`Delete ${selectedLeads.length} Lead${selectedLeads.length > 1 ? 's' : ''}`}
                type="danger"
                onConfirm={handleBulkDelete}
                onCancel={() => setShowBulkDeleteConfirm(false)}
            />
        </div >
    );
}
