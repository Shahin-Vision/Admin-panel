import { useState, useEffect } from "react";
import "../styles/deals.css";

export default function DealDrawer({ onClose, onSave, editingDeal }) {
  const [name, setName] = useState("");
  const [stage, setStage] = useState("");
  const [amount, setAmount] = useState("");
  const [owner, setOwner] = useState("");
  const [closeDate, setCloseDate] = useState("");
  const [priority, setPriority] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingDeal) {
      setName(editingDeal.name || "");
      setStage(editingDeal.stage || "");
      setAmount(editingDeal.amount?.replace(/^\$/, "") || "");
      setOwner(editingDeal.owner || "");
      setCloseDate(editingDeal.closeDate || "");
      setPriority(editingDeal.priority || "");
    }
  }, [editingDeal]);

  const validate = () => {
    let e = {};
    if (!name.trim())   e.name      = "Deal Name is required";
    if (!stage)         e.stage     = "Deal Stage is required";
    if (!amount)        e.amount    = "Amount is required";
    if (!owner)         e.owner     = "Deal Owner is required";
    if (!closeDate)     e.closeDate = "Close Date is required";
    if (!priority)      e.priority  = "Priority is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ name, stage, amount: `$${amount.replace(/^\$/, "")}`, owner, closeDate, priority });
  };

  return (
    <div
      className="deal-drawer-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="deal-drawer">
        {/* Header */}
        <div className="deal-drawer-header">
          <h4>{editingDeal ? "Edit Deal" : "Create Deal"}</h4>
          <button className="deal-drawer-close" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Body */}
        <div className="deal-drawer-body">
          <label>Deal Name <span style={{ color: "#ef4444" }}>*</span></label>
          <input
            type="text"
            placeholder="Enter"
            className={`deal-form-control ${errors.name ? "is-invalid" : ""}`}
            value={name}
            onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: "" }); }}
          />
          {errors.name && <div className="deal-field-error">{errors.name}</div>}

          <label>Deal Stage <span style={{ color: "#ef4444" }}>*</span></label>
          <select
            className={`deal-form-control ${errors.stage ? "is-invalid" : ""}`}
            value={stage}
            onChange={(e) => { setStage(e.target.value); if (errors.stage) setErrors({ ...errors, stage: "" }); }}
          >
            <option value="">Choose</option>
            <option>Appointment Scheduled</option>
            <option>Qualified to Buy</option>
            <option>Presentation Scheduled</option>
            <option>Decision Maker Bought In</option>
            <option>Contract Sent</option>
            <option>Closed Won</option>
            <option>Closed Lost</option>
          </select>
          {errors.stage && <div className="deal-field-error">{errors.stage}</div>}

          <label>Amount <span style={{ color: "#ef4444" }}>*</span></label>
          <input
            type="number"
            placeholder="Enter"
            className={`deal-form-control ${errors.amount ? "is-invalid" : ""}`}
            value={amount}
            onChange={(e) => { setAmount(e.target.value); if (errors.amount) setErrors({ ...errors, amount: "" }); }}
          />
          {errors.amount && <div className="deal-field-error">{errors.amount}</div>}

          <label>Deal Owner <span style={{ color: "#ef4444" }}>*</span></label>
          <select
            className={`deal-form-control ${errors.owner ? "is-invalid" : ""}`}
            value={owner}
            onChange={(e) => { setOwner(e.target.value); if (errors.owner) setErrors({ ...errors, owner: "" }); }}
          >
            <option value="">Choose</option>
            <option>Jane Cooper</option>
            <option>Wade Warren</option>
            <option>Brooklyn Simmons</option>
            <option>Leslie Alexander</option>
            <option>Jenny Wilson</option>
            <option>Guy Hawkins</option>
            <option>Robert Fox</option>
            <option>Cameron Williamson</option>
            <option>Maria Johnson</option>
          </select>
          {errors.owner && <div className="deal-field-error">{errors.owner}</div>}

          <div className="deal-row-2col">
            <div>
              <label>Close Date <span style={{ color: "#ef4444" }}>*</span></label>
              <input
                type="date"
                className={`deal-form-control ${errors.closeDate ? "is-invalid" : ""}`}
                value={closeDate}
                onChange={(e) => { setCloseDate(e.target.value); if (errors.closeDate) setErrors({ ...errors, closeDate: "" }); }}
              />
              {errors.closeDate && <div className="deal-field-error">{errors.closeDate}</div>}
            </div>
            <div>
              <label>Priority <span style={{ color: "#ef4444" }}>*</span></label>
              <select
                className={`deal-form-control ${errors.priority ? "is-invalid" : ""}`}
                value={priority}
                onChange={(e) => { setPriority(e.target.value); if (errors.priority) setErrors({ ...errors, priority: "" }); }}
              >
                <option value="">Choose</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
              {errors.priority && <div className="deal-field-error">{errors.priority}</div>}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="deal-drawer-footer">
          <button className="deal-cancel-btn" onClick={onClose}>Cancel</button>
          <button className="deal-save-btn" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}