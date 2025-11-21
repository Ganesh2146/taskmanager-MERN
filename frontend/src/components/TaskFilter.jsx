import './TaskFilter.css';

function TaskFilter({ selectedStatus, onStatusChange }) {
  const statuses = ['All', 'Pending', 'In Progress', 'Completed'];

  return (
    <div className="task-filter">
      <h3>Filter by Status:</h3>
      <div className="filter-buttons">
        {statuses.map(status => (
          <button
            key={status}
            className={`filter-btn ${selectedStatus === status ? 'active' : ''}`}
            onClick={() => onStatusChange(status)}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TaskFilter;
