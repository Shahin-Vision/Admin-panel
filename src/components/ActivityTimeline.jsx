import "../styles/components.css";

export default function ActivityTimeline({ activities = [], showTickets = true }) {
    // Enhanced grouping logic
    const groupActivities = (activities) => {
        const now = new Date();
        // Clear time part for date comparison
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const groups = {
            upcoming: [],
            today: [],
            currentMonth: [], // Earlier this month
            past: [], // Older months
        };

        activities.forEach((activity) => {
            const actDate = new Date(activity.date || activity.at || activity.createdAt);
            const actDay = new Date(actDate.getFullYear(), actDate.getMonth(), actDate.getDate());

            if (actDate >= tomorrow) {
                // Future activities (tomorrow onwards)
                groups.upcoming.push(activity);
            } else if (actDay.getTime() === today.getTime()) {
                // Today
                groups.today.push(activity);
            } else if (
                actDate.getMonth() === now.getMonth() &&
                actDate.getFullYear() === now.getFullYear() &&
                actDate < today
            ) {
                // Earlier this month
                groups.currentMonth.push(activity);
            } else {
                // Older
                groups.past.push(activity);
            }
        });

        // Sort upcoming ascending (nearest first)
        groups.upcoming.sort((a, b) => {
            const dateA = new Date(a.date || a.at || a.createdAt);
            const dateB = new Date(b.date || b.at || b.createdAt);
            return dateA - dateB;
        });

        // Sort others descending (newest first)
        ["today", "currentMonth", "past"].forEach((key) => {
            groups[key].sort((a, b) => {
                const dateA = new Date(a.date || a.at || a.createdAt);
                const dateB = new Date(b.date || b.at || b.createdAt);
                return dateB - dateA;
            });
        });

        return groups;
    };

    const getActivityIcon = (type) => {
        switch (type) {
            case "task":
                return "bi-check2-square";
            case "meeting":
                return "bi-calendar-event";
            case "call":
                return "bi-telephone";
            case "email":
                return "bi-envelope";
            case "ticket":
                return "bi-ticket-detailed";
            case "note":
                return "bi-journal-text";
            default:
                return "bi-clock-history";
        }
    };

    const formatTime = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleString([], {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // Filter tickets if not showing
    const filteredActivities = showTickets
        ? activities
        : activities.filter((a) => a.type !== "ticket");

    const grouped = groupActivities(filteredActivities);

    const renderGroup = (title, items) => {
        if (items.length === 0) return null;

        return (
            <div className="activity-group">
                <div className="activity-group-title">{title}</div>
                {items.map((activity) => (
                    <div
                        key={activity.id}
                        className={`activity-item ${activity.type || "default"}`}
                    >
                        <div className="activity-header">
                            <span className="activity-title">
                                <i className={`bi ${getActivityIcon(activity.type)} me-2`}></i>
                                {activity.title || activity.text}
                            </span>
                            <span className="activity-time">
                                {formatTime(activity.date || activity.at || activity.createdAt)}
                            </span>
                        </div>
                        {activity.description && (
                            <div className="activity-description">{activity.description}</div>
                        )}
                        {activity.owner && (
                            <div className="activity-description">
                                <i className="bi bi-person me-1"></i>
                                {activity.owner}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="activity-timeline">
            {grouped.upcoming.length > 0 && renderGroup("Upcoming", grouped.upcoming)}
            {grouped.today.length > 0 && renderGroup("Today", grouped.today)}
            {grouped.currentMonth.length > 0 && renderGroup("Earlier This Month", grouped.currentMonth)}
            {grouped.past.length > 0 && renderGroup("Past Activities", grouped.past)}

            {activities.length === 0 && (
                <div className="text-center text-muted py-4">
                    <i className="bi bi-clock-history" style={{ fontSize: 32 }}></i>
                    <p className="mt-2 mb-0">No activities yet</p>
                </div>
            )}
        </div>
    );
}
