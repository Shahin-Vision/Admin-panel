import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = "info") => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const success = useCallback((message) => addToast(message, "success"), [addToast]);
    const error = useCallback((message) => addToast(message, "error"), [addToast]);
    const info = useCallback((message) => addToast(message, "info"), [addToast]);
    const warning = useCallback((message) => addToast(message, "warning"), [addToast]);

    return (
        <ToastContext.Provider value={{ success, error, info, warning }}>
            {children}
            <div
                style={{
                    position: "fixed",
                    bottom: 20,
                    right: 20,
                    zIndex: 9999,
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: 10,
                }}
            >
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        style={{
                            padding: "12px 20px",
                            borderRadius: 8,
                            color: "#fff",
                            fontWeight: 500,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                            animation: "slideIn 0.3s ease",
                            background:
                                toast.type === "success"
                                    ? "#10b981"
                                    : toast.type === "error"
                                        ? "#ef4444"
                                        : toast.type === "warning"
                                            ? "#f59e0b"
                                            : "#3b82f6",
                        }}
                    >
                        {toast.message}
                    </div>
                ))}
            </div>
            <style>{`
        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
