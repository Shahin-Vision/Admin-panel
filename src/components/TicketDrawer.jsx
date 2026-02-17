import { useState,useEffect } from "react";
export default function TicketDrawer({ onClose,onSave,editingTicket}) {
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

  const handleSave = () => {
    if (!name || !status || !priority  || !source || !owner) {
      alert("Please fill required fields");
      return;
    }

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

          <label>Ticket Name *</label>
          <input type="text" placeholder="Enter" value={name}
          onChange={(e)=>setName(e.target.value)}/>

          <label>Description</label>
          <textarea placeholder="Enter"></textarea>

          <div className="row-2">
            <div>
              <label>Ticket Status *</label>
              <select onChange={(e)=>setStatus(e.target.value)}value={status}><option>Choose</option>
              <option >Waiting on us</option>
              <option>Waiting on contact</option>
              <option>New</option>
              <option>Closed</option></select>
            </div>

            <div>
              <label>Source *</label>
              <select  onChange={(e)=>setsource(e.target.value)}value={source}>
                <option value="">Choose</option>
                <option >Mobile</option>
                <option>Chat</option>
                <option>Email</option>
                <option>Paper</option>
                </select>
            </div>
          </div>

          <label>Priority *</label>
          <select  onChange={(e)=>setPriority(e.target.value)} value={priority}>
            <option value="">Choose</option>
            <option >Low</option>
            <option >Medium</option>
            <option >Critical</option>
            <option>High</option>
          </select>

          <label>Ticket Owner *</label>
          <select onChange={(e)=>setowner(e.target.value)} value={owner}>
            <option value="">Choose</option>
            <option>Bruce Lee</option>
            <option>Mike Tyson</option>
            <option>Randy Orton</option>
            <option>Goldberg</option>
            </select>

        </div>

        <div className="drawer-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-save"onClick={handleSave}>
            Save
          </button>
        </div>

      </div>
    </div>
  );
}
