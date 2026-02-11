import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
  getCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
} from "../api/company.api";
import { useNavigate } from "react-router-dom";
import CompanyModal from "../components/companyModel";
import ConfirmModal from "../components/ConfirmModel";
import { useToast } from "../Context/ToastContext";
import { useNotifications } from "../Context/NotificationContext";
import "../styles/components.css";
import "../styles/dashboard.css";

// Sample owners for filtering
const AVAILABLE_OWNERS = [
  "Sulthan",
  "Ahmed",
  "Rahul",
  "Priya",
  "Nisha",
  "Mohammed",
  "David",
  "Sarah",
];

export default function Companies() {
  const navigate = useNavigate();
  const toast = useToast();
  const notifications = useNotifications();

  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Confirm delete modal
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);

  // Filters
  const [filters, setFilters] = useState({
    owner: "",
    city: "",
    industry: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    country: "",
    industry: "",
    website: "",
    owners: [],
    description: "",
    notes: "",
    attachments: [],
  });

  const perPage = 25;

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getCompanies();
    setCompanies(data || []);
  };

  /* ================= CREATE / UPDATE ================= */
  const saveCompany = async () => {
    if (!form.name.trim()) {
      toast.error("Company name is required");
      return;
    }

    try {
      if (editingId) {
        await updateCompany(editingId, form);
        toast.success(`${form.name} updated successfully`);
        notifications?.notifyCompanyUpdated(form.name);
      } else {
        await createCompany(form);
        toast.success(`${form.name} created successfully`);
        notifications?.notifyCompanyCreated(form.name);
      }

      resetModal();
      load();
    } catch (err) {
      toast.error("Failed to save company");
      console.error(err);
    }
  };

  const resetModal = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      city: "",
      country: "",
      industry: "",
      website: "",
      owners: [],
      description: "",
      notes: "",
      attachments: [],
    });
    setEditingId(null);
    setShowModal(false);
  };

  /* ================= EDIT / DELETE ================= */
  const editCompany = (c) => {
    setForm({
      ...c,
      owners: c.owners || (c.owner ? [c.owner] : []),
    });
    setEditingId(c.id);
    setShowModal(true);
  };

  const confirmDelete = (company) => {
    setCompanyToDelete(company);
    setShowDeleteConfirm(true);
  };

  const removeCompany = async () => {
    if (!companyToDelete) return;

    try {
      await deleteCompany(companyToDelete.id);
      toast.success(`${companyToDelete.name} deleted successfully`);
      notifications?.notifyCompanyDeleted(companyToDelete.name);
      load();
    } catch (err) {
      toast.error("Failed to delete company");
      console.error(err);
    } finally {
      setShowDeleteConfirm(false);
      setCompanyToDelete(null);
    }
  };

  /* ================= SEARCH & FILTER ================= */
  const filtered = companies.filter((c) => {
    const q = search.toLowerCase();

    // Text search
    const matchesSearch =
      !search ||
      c.name?.toLowerCase().includes(q) ||
      c.city?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      (Array.isArray(c.owners) && c.owners.some((o) => o.toLowerCase().includes(q))) ||
      c.owner?.toLowerCase().includes(q);

    // Filter by owner
    const matchesOwner =
      !filters.owner ||
      c.owners?.includes(filters.owner) ||
      c.owner === filters.owner;

    // Filter by city
    const matchesCity =
      !filters.city ||
      c.city?.toLowerCase() === filters.city.toLowerCase();

    // Filter by industry
    const matchesIndustry =
      !filters.industry ||
      c.industry?.toLowerCase() === filters.industry.toLowerCase();

    return matchesSearch && matchesOwner && matchesCity && matchesIndustry;
  });

  // Get unique cities and industries for filter dropdowns
  const uniqueCities = [...new Set(companies.map((c) => c.city).filter(Boolean))];
  const uniqueIndustries = [...new Set(companies.map((c) => c.industry).filter(Boolean))];

  /* ================= PAGINATION ================= */
  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  /* ================= CLEAR FILTERS ================= */
  const clearFilters = () => {
    setFilters({ owner: "", city: "", industry: "" });
    setSearch("");
    setPage(1);
  };

  const hasActiveFilters = filters.owner || filters.city || filters.industry || search;

  /* ================= UI ================= */
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Topbar />

        <div className="container-fluid px-4 py-3">
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Companies</h4>

            <div className="d-flex gap-2">
              <button className="btn btn-outline-primary">
                <i className="bi bi-download me-1"></i>
                Import
              </button>
              <button
                className="btn btn-primary"
                onClick={() => setShowModal(true)}
              >
                <i className="bi bi-plus-lg me-1"></i>
                Create
              </button>
            </div>
          </div>

          {/* SEARCH + PAGE */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="input-group" style={{ maxWidth: 360 }}>
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>
              <input
                className="form-control"
                placeholder="Search by name, city, email, owner..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small">
                {filtered.length} companies
              </span>
              <button
                className="btn btn-link text-muted p-0"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                ← Previous
              </button>

              <span className="badge bg-primary">{page}</span>

              <button
                className="btn btn-link text-primary p-0"
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
              >
                Next →
              </button>
            </div>
          </div>

          {/* FILTER BAR */}
          <div className="card mb-3">
            <div className="card-body d-flex flex-wrap gap-2 align-items-center">
              {/* Owner Filter */}
              <select
                className="form-select"
                style={{ maxWidth: 180 }}
                value={filters.owner}
                onChange={(e) => {
                  setFilters({ ...filters, owner: e.target.value });
                  setPage(1);
                }}
              >
                <option value="">All Owners</option>
                {AVAILABLE_OWNERS.map((owner) => (
                  <option key={owner} value={owner}>
                    {owner}
                  </option>
                ))}
              </select>

              {/* City Filter */}
              <select
                className="form-select"
                style={{ maxWidth: 160 }}
                value={filters.city}
                onChange={(e) => {
                  setFilters({ ...filters, city: e.target.value });
                  setPage(1);
                }}
              >
                <option value="">All Cities</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              {/* Industry Filter */}
              <select
                className="form-select"
                style={{ maxWidth: 180 }}
                value={filters.industry}
                onChange={(e) => {
                  setFilters({ ...filters, industry: e.target.value });
                  setPage(1);
                }}
              >
                <option value="">All Industries</option>
                {uniqueIndustries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={clearFilters}
                >
                  <i className="bi bi-x-circle me-1"></i>
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* TABLE */}
          <div className="card">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Industry</th>
                    <th>Owners</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {paginated.map((c) => (
                    <tr key={c.id}>
                      <td
                        className="fw-semibold text-primary"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/companies/${c.id}`)}
                      >
                        {c.name}
                        {c.attachments?.length > 0 && (
                          <i
                            className="bi bi-paperclip ms-1 text-muted"
                            title={`${c.attachments.length} attachments`}
                          ></i>
                        )}
                      </td>
                      <td>{c.email || "-"}</td>
                      <td>{c.phone || "-"}</td>
                      <td>{c.city || "-"}</td>
                      <td>
                        {c.industry ? (
                          <span className="badge bg-light text-dark">
                            {c.industry}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        {Array.isArray(c.owners) && c.owners.length > 0 ? (
                          <div className="d-flex flex-wrap gap-1">
                            {c.owners.slice(0, 2).map((owner) => (
                              <span
                                key={owner}
                                className="badge"
                                style={{
                                  background: "#dbeafe",
                                  color: "#1e40af",
                                  fontSize: 11,
                                }}
                              >
                                {owner}
                              </span>
                            ))}
                            {c.owners.length > 2 && (
                              <span
                                className="badge bg-secondary"
                                style={{ fontSize: 11 }}
                              >
                                +{c.owners.length - 2}
                              </span>
                            )}
                          </div>
                        ) : c.owner ? (
                          <span
                            className="badge"
                            style={{ background: "#dbeafe", color: "#1e40af" }}
                          >
                            {c.owner}
                          </span>
                        ) : (
                          <span className="text-muted">No owner</span>
                        )}
                      </td>
                      <td>
                        {c.createdAt
                          ? new Date(c.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => editCompany(c)}
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => confirmDelete(c)}
                          title="Delete"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}

                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center py-5">
                        <i
                          className="bi bi-building text-muted"
                          style={{ fontSize: 48 }}
                        ></i>
                        <p className="text-muted mt-2 mb-0">
                          {hasActiveFilters
                            ? "No companies match your filters"
                            : "No companies found"}
                        </p>
                        {hasActiveFilters && (
                          <button
                            className="btn btn-link"
                            onClick={clearFilters}
                          >
                            Clear filters
                          </button>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* CREATE/EDIT MODAL */}
      <CompanyModal
        show={showModal}
        onClose={resetModal}
        onSave={saveCompany}
        form={form}
        setForm={setForm}
        isEdit={!!editingId}
      />

      {/* DELETE CONFIRM MODAL */}
      <ConfirmModal
        show={showDeleteConfirm}
        title="Delete Company"
        message={`Are you sure you want to delete "${companyToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        onConfirm={removeCompany}
        onCancel={() => {
          setShowDeleteConfirm(false);
          setCompanyToDelete(null);
        }}
      />
    </div>
  );
}
