import { useEffect, useState } from 'react';
import './TaskForm.css';

const INITIAL_FORM = {
  taskName: '',
  description: '',
  dueDate: '',
  status: 'PENDING',
};

function TaskForm({ editingTask, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setFormData({
        taskName: editingTask.taskName || '',
        description: editingTask.description || '',
        dueDate: editingTask.dueDate || '',
        status: editingTask.status || 'PENDING',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setValidationError('');
  }, [editingTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === 'taskName' && validationError) {
      setValidationError('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.taskName.trim();

    if (!trimmedName) {
      setValidationError('Task name is required.');
      return;
    }

    onSubmit({
      taskName: trimmedName,
      description: formData.description.trim() || null,
      dueDate: formData.dueDate || null,
      status: formData.status,
    });
  };

  const isEditing = Boolean(editingTask);

  return (
    <div className="card task-form-card border-0 shadow-sm mb-4">
      <div className="card-header task-form-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{isEditing ? 'Edit Task' : 'Create New Task'}</h5>
        <button
          type="button"
          className="btn-close"
          aria-label="Close form"
          onClick={onCancel}
          disabled={isSubmitting}
        />
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="taskName" className="form-label fw-semibold">
                Task Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="taskName"
                name="taskName"
                className={`form-control ${validationError ? 'is-invalid' : ''}`}
                placeholder="Enter task name"
                maxLength={150}
                value={formData.taskName}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {validationError && (
                <div className="invalid-feedback">{validationError}</div>
              )}
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="dueDate" className="form-label fw-semibold">
                Due Date
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                className="form-control"
                value={formData.dueDate}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="status" className="form-label fw-semibold">
                Status
              </label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
                disabled={isSubmitting}
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="description" className="form-label fw-semibold">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="form-control"
                placeholder="Add optional details about this task"
                maxLength={1000}
                value={formData.description}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary task-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? 'Update Task'
                  : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
