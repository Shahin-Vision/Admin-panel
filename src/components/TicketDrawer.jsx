import { useState, useEffect } from "react";
export default function TicketDrawer({ onClose, onSave, editingTicket }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [source, setsource] = useState("");
  const [owner, setowner] = useState("");

  useEffect(() => {
    if (editingTicket) {
      setName(editingTicket.name || "");
      setStatus(editingTicket.status || "");
      setPriority(editingTicket.priority || "");
      setsource(editingTicket.source || "");
      setowner(editingTicket.owner || "");
    }
  }, [editingTicket]);

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!name.trim()) newErrors.name = "Ticket Name is required";
    if (!status) newErrors.status = "Status is required";
    if (!source) newErrors.source = "Source is required";
    if (!priority) newErrors.priority = "Priority is required";
    if (!owner) newErrors.owner = "Owner is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    onSave({
      name,
      status,
      priority,
      source,
      owner
    });
  };

  return (
    <div className="drawer-overlay">
      <div className="drawer">

        <div className="drawer-header">
          <h4>Create Ticket</h4>
          <span className="close-btn" onClick={onClose} >✕</span>
        </div>

        <div className="drawer-body">

          <label>Ticket Name <span className="text-danger">*</span></label>
          <input
            type="text"
            placeholder="Enter"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
          />
          {errors.name && <div className="text-danger small">{errors.name}</div>}

          <label className="mt-3">Description</label>
          <textarea className="form-control" placeholder="Enter"></textarea>

          <div className="row mt-3">
            <div className="col-6">
              <label>Ticket Status <span className="text-danger">*</span></label>
              <select
                className={`form-select ${errors.status ? "is-invalid" : ""}`}
                onChange={(e) => {
                  setStatus(e.target.value);
                  if (errors.status) setErrors({ ...errors, status: "" });
                }}
                value={status}
              >
                <option value="">Choose</option>
                <option >Waiting on us</option>
                <option>Waiting on contact</option>
                <option>New</option>
                <option>Closed</option>
              </select>
              {errors.status && <div className="text-danger small">{errors.status}</div>}
            </div>

            <div className="col-6">
              <label>Source <span className="text-danger">*</span></label>
              <select
                className={`form-select ${errors.source ? "is-invalid" : ""}`}
                onChange={(e) => {
                  setsource(e.target.value);
                  if (errors.source) setErrors({ ...errors, source: "" });
                }}
                value={source}
              >
                <option value="">Choose</option>
                <option >Mobile</option>
                <option>Chat</option>
                <option>Email</option>
                <option>Paper</option>
              </select>
              {errors.source && <div className="text-danger small">{errors.source}</div>}
            </div>
          </div>

          <label className="mt-3">Priority <span className="text-danger">*</span></label>
          <select
            className={`form-select ${errors.priority ? "is-invalid" : ""}`}
            onChange={(e) => {
              setPriority(e.target.value);
              if (errors.priority) setErrors({ ...errors, priority: "" });
            }}
            value={priority}
          >
            <option value="">Choose</option>
            <option >Low</option>
            <option >Medium</option>
            <option >Critical</option>
            <option>High</option>
          </select>
          {errors.priority && <div className="text-danger small">{errors.priority}</div>}

          <label className="mt-3">Ticket Owner <span className="text-danger">*</span></label>
          <select
            className={`form-select ${errors.owner ? "is-invalid" : ""}`}
            onChange={(e) => {
              setowner(e.target.value);
              if (errors.owner) setErrors({ ...errors, owner: "" });
            }}
            value={owner}
          >
            <option value="">Choose</option>
            <option>Bruce Lee</option>
            <option>Mike Tyson</option>
            <option>Randy Orton</option>
            <option>Goldberg</option>
          </select>
          {errors.owner && <div className="text-danger small">{errors.owner}</div>}

        </div>

        <div className="drawer-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
