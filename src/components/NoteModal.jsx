import { useState } from "react";

export default function NoteModal({ show, onClose, onSave }) {
    const [content, setContent] = useState("");

    if (!show) return null;

    const handleSave = () => {
        if (content.trim()) {
            onSave(content);
            setContent("");
        }
    };

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">Add Note</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <textarea
                            className="form-control"
                            rows="5"
                            placeholder="Enter your note..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <div className="modal-footer border-0">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleSave}
                            disabled={!content.trim()}
                        >
                            Save Note
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
