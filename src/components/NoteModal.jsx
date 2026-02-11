import { useState } from "react";
import RichTextEditor from "./RichTextEditor";
import "../styles/components.css";

export default function NoteModal({
    show,
    onClose,
    onSave,
}) {
    const [note, setNote] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = () => {
        if (!note.trim()) {
            setError("Note content is required");
            return;
        }
        onSave(note);
        setNote("");
        setError("");
    };

    if (!show) return null;

    return (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="bi bi-journal-text me-2"></i>
                            Add Note
                        </h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body">
                        <RichTextEditor
                            label="Note Content"
                            value={note}
                            onChange={(val) => {
                                setNote(val);
                                setError("");
                            }}
                            placeholder="Write your note here..."
                        />
                        {error && (
                            <div className="text-danger mt-2 small">
                                <i className="bi bi-exclamation-circle me-1"></i>
                                {error}
                            </div>
                        )}
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            <i className="bi bi-check-lg me-2"></i>
                            Save Note
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
