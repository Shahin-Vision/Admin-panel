import "../styles/components.css";

export default function TaskItem({
    task,
    onToggleComplete,
    onEdit,
    onDelete,
}) {
    const isOverdue = () => {
        if (!task.dueDate || task.completed) return false;
        return new Date(task.dueDate) < new Date();
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const date = new Date(dateStr);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
        });
    };

    return (
        <div className={`task-item ${task.completed ? "completed" : ""}`}>
            <div
                className={`task-checkbox ${task.completed ? "completed" : ""}`}
                onClick={() => onToggleComplete(task.id)}
            >
                {task.completed && <i className="bi bi-check" style={{ fontSize: 14 }}></i>}
            </div>

            <div className="task-content">
                <div className="task-title">{task.title}</div>
                <div className="task-meta">
                    {task.dueDate && (
                        <span className={`task-due-date ${isOverdue() ? "overdue" : ""}`}>
                            <i className="bi bi-calendar"></i>
                            {formatDate(task.dueDate)}
                            {isOverdue() && " (Overdue)"}
                        </span>
                    )}
                    {task.assignee && (
                        <span>
                            <i className="bi bi-person"></i>
                            {task.assignee}
                        </span>
                    )}
                    {task.priority && (
                        <span className={`badge bg-${task.priority === "high" ? "danger" :
                                task.priority === "medium" ? "warning" : "secondary"
                            }`}>
                            {task.priority}
                        </span>
                    )}
                </div>
            </div>

            <div className="task-actions">
                {onEdit && (
                    <button
                        className="btn btn-sm btn-link text-primary p-1"
                        onClick={() => onEdit(task)}
                    >
                        <i className="bi bi-pencil"></i>
                    </button>
                )}
                {onDelete && (
                    <button
                        className="btn btn-sm btn-link text-danger p-1"
                        onClick={() => onDelete(task.id)}
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                )}
            </div>
        </div>
    );
}
