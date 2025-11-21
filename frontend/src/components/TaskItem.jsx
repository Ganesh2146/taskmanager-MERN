import './TaskItem.css';

function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleStatusChange = (e) => {
    onStatusChange(task._id, { ...task, status: e.target.value });
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority.toLowerCase()}`;
  };

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className={`task-item ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <div className="meta-item">
          <span className="meta-label">Due Date:</span>
          <span className="meta-value">{formatDate(task.dueDate)}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Status:</span>
          <select
            value={task.status}
            onChange={handleStatusChange}
            className="status-select"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="task-actions">
        <button
          onClick={() => onEdit(task)}
          className="btn btn-edit"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="btn btn-delete"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
