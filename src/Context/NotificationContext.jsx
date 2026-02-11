import { createContext, useContext, useState, useCallback } from "react";


const NotificationContext = createContext();

export function useNotifications() {
    return useContext(NotificationContext);
}

export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState(() => {
        const stored = localStorage.getItem("crm_notifications");
        return stored ? JSON.parse(stored) : [];
    });

    const saveNotifications = (notifs) => {
        localStorage.setItem("crm_notifications", JSON.stringify(notifs));
        setNotifications(notifs);
    };

    const addNotification = useCallback((notification) => {
        const newNotif = {
            id: Date.now() + Math.random(),
            ...notification,
            createdAt: new Date().toISOString(),
            read: false,
        };

        setNotifications((prev) => {
            const updated = [newNotif, ...prev].slice(0, 50); // Keep last 50
            localStorage.setItem("crm_notifications", JSON.stringify(updated));
            return updated;
        });
    }, []);

    const markAsRead = useCallback((id) => {
        setNotifications((prev) => {
            const updated = prev.map((n) =>
                n.id === id ? { ...n, read: true } : n
            );
            localStorage.setItem("crm_notifications", JSON.stringify(updated));
            return updated;
        });
    }, []);

    const markAllAsRead = useCallback(() => {
        setNotifications((prev) => {
            const updated = prev.map((n) => ({ ...n, read: true }));
            localStorage.setItem("crm_notifications", JSON.stringify(updated));
            return updated;
        });
    }, []);

    const clearAll = useCallback(() => {
        localStorage.removeItem("crm_notifications");
        setNotifications([]);
    }, []);

    const unreadCount = notifications.filter((n) => !n.read).length;

    // Helper functions for common notification types
    const notifyCompanyCreated = (companyName) => {
        addNotification({
            type: "create",
            title: "Company Created",
            message: `${companyName} has been added`,
            icon: "bi-building-add",
        });
    };

    const notifyCompanyUpdated = (companyName) => {
        addNotification({
            type: "update",
            title: "Company Updated",
            message: `${companyName} has been updated`,
            icon: "bi-pencil-square",
        });
    };

    const notifyCompanyDeleted = (companyName) => {
        addNotification({
            type: "delete",
            title: "Company Deleted",
            message: `${companyName} has been removed`,
            icon: "bi-trash",
        });
    };

    const notifyEmailSent = (to) => {
        addNotification({
            type: "email",
            title: "Email Sent",
            message: `Email sent to ${to}`,
            icon: "bi-envelope-check",
        });
    };

    const notifyCallMade = (contactName) => {
        addNotification({
            type: "call",
            title: "Call Completed",
            message: `Call with ${contactName} completed`,
            icon: "bi-telephone-forward",
        });
    };

    return (
        <NotificationContext.Provider
            value={{
                notifications,
                unreadCount,
                addNotification,
                markAsRead,
                markAllAsRead,
                clearAll,
                notifyCompanyCreated,
                notifyCompanyUpdated,
                notifyCompanyDeleted,
                notifyEmailSent,
                notifyCallMade,
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
}
