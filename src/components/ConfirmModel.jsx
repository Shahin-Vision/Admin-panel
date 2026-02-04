export default function ConfirmModal({
    show,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    type = "danger",
    onConfirm,
    onCancel,
}) {
    if (!show) return null;

    const buttonClass = type === "danger" ? "btn-danger" : "btn-primary";

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">{title}</h5>
                        <button className="btn-close" onClick={onCancel}></button>
                    </div>
                    <div className="modal-body">
                        <p className="text-muted mb-0">{message}</p>
                    </div>
                    <div className="modal-footer border-0">
                        <button className="btn btn-outline-secondary" onClick={onCancel}>
                            {cancelText}
                        </button>
                        <button className={`btn ${buttonClass}`} onClick={onConfirm}>
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
