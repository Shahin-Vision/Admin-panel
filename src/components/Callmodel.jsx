import { useState, useEffect } from "react";
import "../styles/components.css";

export default function CallModal({
    show,
    onClose,
    contact = {},
    onInitiateCall,
    onEndCall,
}) {
    const [callStatus, setCallStatus] = useState("idle"); // idle, calling, connected, ended
    const [duration, setDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);

    // Timer for call duration
    useEffect(() => {
        let interval;
        if (callStatus === "connected") {
            interval = setInterval(() => {
                setDuration((d) => d + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [callStatus]);

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    const handleStartCall = async () => {
        setCallStatus("calling");

        try {
            // Mock delay for calling
            await new Promise((resolve) => setTimeout(resolve, 2000));

            if (onInitiateCall) {
                await onInitiateCall(contact.phone);
            }

            setCallStatus("connected");
        } catch (err) {
            console.error("Failed to initiate call:", err);
            setCallStatus("idle");
        }
    };

    const handleEndCall = async () => {
        if (onEndCall) {
            await onEndCall();
        }

        setCallStatus("ended");
        setTimeout(() => {
            setCallStatus("idle");
            setDuration(0);
            onClose();
        }, 1000);
    };

    const handleClose = () => {
        if (callStatus === "connected" || callStatus === "calling") {
            handleEndCall();
        } else {
            onClose();
        }
    };

    if (!show) return null;

    const firstLetter = (contact.name || "?").charAt(0).toUpperCase();

    return (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-body call-modal">
                        <div className="call-avatar">{firstLetter}</div>
                        <div className="call-name">{contact.name || "Unknown"}</div>
                        <div className="call-number">{contact.phone || "No phone number"}</div>

                        {callStatus === "idle" && (
                            <>
                                <div className="call-status">Ready to call</div>
                                <div className="call-actions">
                                    <button
                                        className="call-btn"
                                        style={{ background: "#10b981", color: "#fff" }}
                                        onClick={handleStartCall}
                                        disabled={!contact.phone}
                                    >
                                        <i className="bi bi-telephone"></i>
                                    </button>
                                    <button className="call-btn mute" onClick={handleClose}>
                                        <i className="bi bi-x-lg"></i>
                                    </button>
                                </div>
                            </>
                        )}

                        {callStatus === "calling" && (
                            <>
                                <div className="call-status calling">Calling...</div>
                                <div className="call-actions">
                                    <button className="call-btn end" onClick={handleEndCall}>
                                        <i className="bi bi-telephone-x"></i>
                                    </button>
                                </div>
                            </>
                        )}

                        {callStatus === "connected" && (
                            <>
                                <div className="call-timer">{formatDuration(duration)}</div>
                                <div className="call-status" style={{ color: "#10b981" }}>
                                    <i className="bi bi-circle-fill me-2" style={{ fontSize: 8 }}></i>
                                    Connected
                                </div>
                                <div className="call-actions">
                                    <button
                                        className={`call-btn mute ${isMuted ? "active" : ""}`}
                                        onClick={() => setIsMuted(!isMuted)}
                                        style={isMuted ? { background: "#fef2f2", color: "#ef4444" } : {}}
                                    >
                                        <i className={`bi bi-mic${isMuted ? "-mute" : ""}`}></i>
                                    </button>
                                    <button className="call-btn end" onClick={handleEndCall}>
                                        <i className="bi bi-telephone-x"></i>
                                    </button>
                                </div>
                            </>
                        )}

                        {callStatus === "ended" && (
                            <>
                                <div className="call-timer">{formatDuration(duration)}</div>
                                <div className="call-status" style={{ color: "#ef4444" }}>
                                    Call Ended
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
