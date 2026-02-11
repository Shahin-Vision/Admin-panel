import { useState } from "react";
import RichTextEditor from "./RichTextEditor";
import FileUpload from "./FileUpload";
import FormField from "./FormField";
import "../styles/components.css";

export default function EmailComposer({
    show,
    onClose,
    onSend,
    defaultTo = "",
    companyName = "",
    existingAttachments = [],
}) {
    const [email, setEmail] = useState({
        to: defaultTo,
        cc: "",
        bcc: "",
        subject: "",
        body: "",
    });
    const [attachments, setAttachments] = useState([]);
    const [showAttachmentSelect, setShowAttachmentSelect] = useState(false);
    const [sending, setSending] = useState(false);
    const [errors, setErrors] = useState({});

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validate = () => {
        const newErrors = {};
        if (!email.to.trim()) {
            newErrors.to = "Recipient is required";
        } else if (!validateEmail(email.to)) {
            newErrors.to = "Invalid email address";
        }
        if (!email.subject.trim()) {
            newErrors.subject = "Subject is required";
        }
        if (!email.body.trim()) {
            newErrors.body = "Message body is required";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSend = async () => {
        if (!validate()) return;

        setSending(true);
        try {
            await onSend({ ...email, attachments });
            onClose();
        } catch (err) {
            console.error("Failed to send email:", err);
        } finally {
            setSending(false);
        }
    };

    const toggleExistingAttachment = (file) => {
        const exists = attachments.find((a) => a.id === file.id);
        if (exists) {
            setAttachments(attachments.filter((a) => a.id !== file.id));
        } else {
            setAttachments([...attachments, file]);
        }
    };

    if (!show) return null;

    return (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="bi bi-envelope me-2"></i>
                            Compose Email
                            {companyName && <span className="text-muted ms-2">to {companyName}</span>}
                        </h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body email-composer">
                        {/* To Field */}
                        <div className="email-field">
                            <span className="email-field-label">To:</span>
                            <input
                                type="email"
                                value={email.to}
                                onChange={(e) => setEmail({ ...email, to: e.target.value })}
                                placeholder="recipient@example.com"
                            />
                        </div>
                        {errors.to && (
                            <div className="error-message" style={{ paddingLeft: 60 }}>
                                <i className="bi bi-exclamation-circle"></i>
                                {errors.to}
                            </div>
                        )}

                        {/* CC Field */}
                        <div className="email-field">
                            <span className="email-field-label">CC:</span>
                            <input
                                type="email"
                                value={email.cc}
                                onChange={(e) => setEmail({ ...email, cc: e.target.value })}
                                placeholder="cc@example.com"
                            />
                        </div>

                        {/* BCC Field */}
                        <div className="email-field">
                            <span className="email-field-label">BCC:</span>
                            <input
                                type="email"
                                value={email.bcc}
                                onChange={(e) => setEmail({ ...email, bcc: e.target.value })}
                                placeholder="bcc@example.com"
                            />
                        </div>

                        {/* Subject */}
                        <FormField
                            label="Subject"
                            value={email.subject}
                            onChange={(e) => setEmail({ ...email, subject: e.target.value })}
                            required
                            error={errors.subject}
                            placeholder="Enter email subject"
                        />

                        {/* Body */}
                        <RichTextEditor
                            label="Message"
                            value={email.body}
                            onChange={(val) => setEmail({ ...email, body: val })}
                            placeholder="Write your message..."
                            required
                        />
                        {errors.body && (
                            <div className="error-message">
                                <i className="bi bi-exclamation-circle"></i>
                                {errors.body}
                            </div>
                        )}

                        {/* Attachments */}
                        <div className="mt-3">
                            <label className="form-label">Attachments</label>

                            {/* Select from existing company attachments */}
                            {existingAttachments.length > 0 && (
                                <div className="mb-3">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary btn-sm"
                                        onClick={() => setShowAttachmentSelect(!showAttachmentSelect)}
                                    >
                                        <i className="bi bi-folder me-1"></i>
                                        Select from Company Files
                                    </button>

                                    {showAttachmentSelect && (
                                        <div className="border rounded p-2 mt-2">
                                            {existingAttachments.map((file) => (
                                                <div
                                                    key={file.id}
                                                    className="form-check"
                                                    onClick={() => toggleExistingAttachment(file)}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={attachments.some((a) => a.id === file.id)}
                                                        onChange={() => { }}
                                                    />
                                                    <label className="form-check-label">
                                                        {file.name}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Upload new attachments */}
                            <FileUpload
                                files={attachments.filter((a) => !existingAttachments.find((e) => e.id === a.id))}
                                onChange={(newFiles) => {
                                    const existingFromCompany = attachments.filter((a) =>
                                        existingAttachments.find((e) => e.id === a.id)
                                    );
                                    setAttachments([...existingFromCompany, ...newFiles]);
                                }}
                                accept="*"
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-outline-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleSend}
                            disabled={sending}
                        >
                            {sending ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-send me-2"></i>
                                    Send Email
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
