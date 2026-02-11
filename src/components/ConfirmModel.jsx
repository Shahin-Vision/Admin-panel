import "../styles/components.css";

export default function ConfirmModal({
    show,
    title = "Are you sure?",
    message = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    type = "danger", // 'danger' or 'warning'
    onConfirm,
    onCancel,
}) {
    if (!show) return null;

    return (
        <div className="confirm-modal-overlay" onClick={onCancel}>
            <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
                <div className={`confirm-modal-icon ${type}`}>
                    {type === "danger" ? (
                        <i className="bi bi-exclamation-triangle"></i>
                    ) : (
                        <i className="bi bi-question-circle"></i>
                    )}
                </div>

                <div className="confirm-modal-title">{title}</div>
                <div className="confirm-modal-message">{message}</div>

                <div className="confirm-modal-actions">
                    <button className="btn-cancel" onClick={onCancel}>
                        {cancelText}
                    </button>
                    <button className="btn-confirm" onClick={onConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
