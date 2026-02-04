import { useState } from "react";

export default function CallModal({ show, onClose, contact, onInitiateCall, onEndCall }) {
    const [isCallActive, setIsCallActive] = useState(false);
    const [callDuration, setCallDuration] = useState(0);

    if (!show) return null;

    const handleStartCall = () => {
        setIsCallActive(true);
        onInitiateCall?.();
    };

    const handleEndCall = () => {
        setIsCallActive(false);
        setCallDuration(0);
        onEndCall?.();
        onClose();
    };

    return (
        <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h5 className="modal-title fw-bold">
                            {isCallActive ? "Call in Progress" : "Make a Call"}
                        </h5>
                        {!isCallActive && <button className="btn-close" onClick={onClose}></button>}
                    </div>
                    <div className="modal-body text-center py-4">
                        <div
                            style={{
                                width: 80,
                                height: 80,
                                borderRadius: "50%",
                                background: isCallActive ? "#10b981" : "#e5e7eb",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 20px",
                            }}
                        >
                            <i
                                className={`bi bi-telephone${isCallActive ? "-fill" : ""}`}
                                style={{ fontSize: 32, color: isCallActive ? "#fff" : "#6b7280" }}
                            ></i>
                        </div>
                        <h5 className="fw-bold mb-1">{contact?.name || "Unknown"}</h5>
                        <p className="text-muted mb-0">{contact?.phone || "No phone number"}</p>
                    </div>
                    <div className="modal-footer border-0 justify-content-center">
                        {!isCallActive ? (
                            <>
                                <button className="btn btn-outline-secondary" onClick={onClose}>
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-success"
                                    onClick={handleStartCall}
                                    disabled={!contact?.phone}
                                >
                                    <i className="bi bi-telephone me-1"></i>
                                    Start Call
                                </button>
                            </>
                        ) : (
                            <button className="btn btn-danger btn-lg" onClick={handleEndCall}>
                                <i className="bi bi-telephone-x me-1"></i>
                                End Call
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
