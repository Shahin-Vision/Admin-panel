import { useState, useEffect } from "react";
import FormField from "./FormField";
import MultiSelect from "./MultiSelect";
import RichTextEditor from "./RichTextEditor";
import FileUpload from "./FileUpload";
import "../styles/components.css";

// Sample owners list - in production, this would come from an API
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

export default function CompanyModal({
  show,
  onClose,
  onSave,
  form,
  setForm,
  isEdit,
}) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Reset errors when modal opens/closes
  useEffect(() => {
    if (!show) {
      setErrors({});
      setTouched({});
    }
  }, [show]);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value?.trim()) return "Company name is required";
        if (value.length < 2) return "Name must be at least 2 characters";
        break;
      case "email":
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return "Invalid email address";
        }
        break;
      case "phone":
        if (value && !/^[\d\s\-+()]{7,20}$/.test(value)) {
          return "Invalid phone number";
        }
        break;
      case "website":
        if (value && !/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/.test(value)) {
          return "Invalid website URL";
        }
        break;
      default:
        break;
    }
    return "";
  };

  const validateAll = () => {
    const newErrors = {};
    const fields = ["name", "email", "phone", "website"];

    fields.forEach((field) => {
      const error = validateField(field, form[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Validate on change if field was touched
    if (touched[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = () => {
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      phone: true,
      website: true,
    });

    if (validateAll()) {
      onSave();
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ background: "#00000080" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className={`bi ${isEdit ? "bi-pencil-square" : "bi-building-add"} me-2`}></i>
              {isEdit ? "Edit Company" : "Create Company"}
            </h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            {/* Basic Information */}
            <h6 className="text-muted mb-3 border-bottom pb-2">
              <i className="bi bi-info-circle me-2"></i>
              Basic Information
            </h6>

            <div className="row">
              <div className="col-md-6">
                <FormField
                  label="Company Name"
                  name="name"
                  value={form.name || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  error={touched.name ? errors.name : ""}
                  placeholder="Enter company name"
                />
              </div>

              <div className="col-md-6">
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : ""}
                  placeholder="company@example.com"
                />
              </div>

              <div className="col-md-6">
                <FormField
                  label="Phone"
                  name="phone"
                  value={form.phone || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone ? errors.phone : ""}
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div className="col-md-6">
                <FormField
                  label="Website"
                  name="website"
                  value={form.website || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.website ? errors.website : ""}
                  placeholder="https://www.example.com"
                />
              </div>

              <div className="col-md-6">
                <FormField
                  label="Industry"
                  name="industry"
                  value={form.industry || ""}
                  onChange={handleChange}
                  placeholder="e.g., Technology, Finance"
                />
              </div>
            </div>

            {/* Location */}
            <h6 className="text-muted mb-3 mt-4 border-bottom pb-2">
              <i className="bi bi-geo-alt me-2"></i>
              Location
            </h6>

            <div className="row">
              <div className="col-md-6">
                <FormField
                  label="City"
                  name="city"
                  value={form.city || ""}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              <div className="col-md-6">
                <FormField
                  label="Country"
                  name="country"
                  value={form.country || ""}
                  onChange={handleChange}
                  placeholder="Enter country"
                />
              </div>
            </div>

            {/* Owners */}
            <h6 className="text-muted mb-3 mt-4 border-bottom pb-2">
              <i className="bi bi-people me-2"></i>
              Ownership
            </h6>

            <MultiSelect
              label="Owners"
              options={AVAILABLE_OWNERS}
              value={form.owners || []}
              onChange={(owners) => setForm({ ...form, owners })}
              placeholder="Select one or more owners..."
            />

            {/* Description */}
            <h6 className="text-muted mb-3 mt-4 border-bottom pb-2">
              <i className="bi bi-card-text me-2"></i>
              Description
            </h6>

            <RichTextEditor
              label="Company Description"
              value={form.description || ""}
              onChange={(description) => setForm({ ...form, description })}
              placeholder="Enter company description with formatting..."
            />

            {/* Notes */}
            <RichTextEditor
              label="Internal Notes"
              value={form.notes || ""}
              onChange={(notes) => setForm({ ...form, notes })}
              placeholder="Add internal notes..."
            />

            {/* Attachments */}
            <h6 className="text-muted mb-3 mt-4 border-bottom pb-2">
              <i className="bi bi-paperclip me-2"></i>
              Attachments
            </h6>

            <FileUpload
              label="Upload Files"
              files={form.attachments || []}
              onChange={(attachments) => setForm({ ...form, attachments })}
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
              maxSize={10}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-outline-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              <i className={`bi ${isEdit ? "bi-check-lg" : "bi-plus-lg"} me-2`}></i>
              {isEdit ? "Update Company" : "Create Company"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
