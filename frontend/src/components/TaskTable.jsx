import './TaskTable.css';

const STATUS_STYLES = {
  PENDING: { label: 'Pending', className: 'badge-pending' },
  IN_PROGRESS: { label: 'In Progress', className: 'badge-in-progress' },
  COMPLETED: { label: 'Completed', className: 'badge-completed' },
};

const formatDate = (dateValue) => {
  if (!dateValue) {
    return '—';
  }
  const date = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const formatDateTime = (dateTimeValue) => {
  if (!dateTimeValue) {
    return '—';
  }
  const date = new Date(dateTimeValue);
  if (Number.isNaN(date.getTime())) {
    return dateTimeValue;
  }
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function TaskTable({ tasks, loading, onEdit, onDelete, onComplete, activeFilter }) {
  if (loading) {
    return (
      <div className="task-table-state text-center py-5">
        <div className="spinner-border text-primary mb-2" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-muted mb-0">Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="task-table-state text-center py-5">
        <h6 className="fw-semibold text-secondary mb-1">No tasks found</h6>
        <p className="text-muted mb-0">
          {activeFilter === 'ALL'
            ? 'Click "Add Task" above to create your first task.'
            : 'No tasks match the selected status filter.'}
        </p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0 task-table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Task</th>
            <th scope="col">Description</th>
            <th scope="col">Due Date</th>
            <th scope="col">Status</th>
            <th scope="col">Created</th>
            <th scope="col" className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const statusMeta = STATUS_STYLES[task.status] || {
              label: task.status,
              className: 'badge-pending',
            };
            const isCompleted = task.status === 'COMPLETED';

            return (
              <tr key={task.taskId} className={isCompleted ? 'task-row-completed' : ''}>
                <td className="text-muted fw-semibold">{task.taskId}</td>
                <td className="task-name-cell">{task.taskName}</td>
                <td className="task-description-cell">
                  {task.description || <span className="text-muted">—</span>}
                </td>
                <td className="text-nowrap">{formatDate(task.dueDate)}</td>
                <td>
                  <span className={`badge status-badge ${statusMeta.className}`}>
                    {statusMeta.label}
                  </span>
                </td>
                <td className="text-nowrap text-muted small">
                  {formatDateTime(task.createdAt)}
                </td>
                <td className="text-end text-nowrap">
                  <div className="btn-group btn-group-sm" role="group" aria-label="Task actions">
                    <button
                      type="button"
                      className="btn btn-outline-success"
                      onClick={() => onComplete(task)}
                      disabled={isCompleted}
                      title={isCompleted ? 'Already completed' : 'Mark as completed'}
                    >
                      Complete
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => onEdit(task)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => onDelete(task)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
