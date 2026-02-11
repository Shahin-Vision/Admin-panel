import { createContext, useContext, useState, useCallback } from "react";
import "../styles/toast.css";

const ToastContext = createContext();

export function useToast() {
    return useContext(ToastContext);
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = "success", duration = 4000) => {
        const id = Date.now() + Math.random();
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, duration);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const success = (message) => addToast(message, "success");
    const error = (message) => addToast(message, "error");
    const info = (message) => addToast(message, "info");
    const warning = (message) => addToast(message, "warning");

    return (
        <ToastContext.Provider value={{ addToast, success, error, info, warning }}>
            {children}

            {/* Toast Container */}
            <div className="toast-container">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`toast-item toast-${toast.type}`}
                        onClick={() => removeToast(toast.id)}
                    >
                        <div className="toast-icon">
                            {toast.type === "success" && <i className="bi bi-check-circle-fill"></i>}
                            {toast.type === "error" && <i className="bi bi-x-circle-fill"></i>}
                            {toast.type === "info" && <i className="bi bi-info-circle-fill"></i>}
                            {toast.type === "warning" && <i className="bi bi-exclamation-triangle-fill"></i>}
                        </div>
                        <span className="toast-message">{toast.message}</span>
                        <button className="toast-close" onClick={() => removeToast(toast.id)}>
                            <i className="bi bi-x"></i>
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
