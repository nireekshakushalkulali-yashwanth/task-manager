import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskTable from './components/TaskTable.jsx';
import AlertMessage from './components/AlertMessage.jsx';
import {
  createTask,
  deleteTask,
  extractErrorMessage,
  getAllTasks,
  getTasksByStatus,
  updateTask,
} from './services/taskService.js';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ total: 0, pending: 0, completed: 0 });
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [alert, setAlert] = useState(null);

  const showMessage = useCallback((type, message) => {
    setAlert({ type, message });
  }, []);

  useEffect(() => {
    if (!alert) {
      return undefined;
    }
    const timer = setTimeout(() => setAlert(null), 5000);
    return () => clearTimeout(timer);
  }, [alert]);

  const loadTasks = useCallback(async (activeStatus) => {
    setLoading(true);
    try {
      const allTasks = await getAllTasks();
      const pendingCount = allTasks.filter((t) => t.status === 'PENDING').length;
      const completedCount = allTasks.filter((t) => t.status === 'COMPLETED').length;
      setSummary({
        total: allTasks.length,
        pending: pendingCount,
        completed: completedCount,
      });

      if (activeStatus === 'ALL') {
        setTasks(allTasks);
      } else {
        const filteredTasks = await getTasksByStatus(activeStatus);
        setTasks(filteredTasks);
      }
    } catch (error) {
      showMessage('error', extractErrorMessage(error, 'Failed to load tasks.'));
    } finally {
      setLoading(false);
    }
  }, [showMessage]);

  useEffect(() => {
    loadTasks(statusFilter);
  }, [statusFilter, loadTasks]);

  const handleOpenCreateForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const handleOpenEditForm = (task) => {
    setEditingTask(task);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleSubmitForm = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask.taskId, formData);
        showMessage('success', 'Task updated successfully.');
      } else {
        await createTask(formData);
        showMessage('success', 'Task created successfully.');
      }
      setShowForm(false);
      setEditingTask(null);
      await loadTasks(statusFilter);
    } catch (error) {
      showMessage(
        'error',
        extractErrorMessage(error, 'Failed to save task. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteTask = async (task) => {
    try {
      await updateTask(task.taskId, {
        taskName: task.taskName,
        description: task.description,
        dueDate: task.dueDate,
        status: 'COMPLETED',
      });
      showMessage('success', `Marked "${task.taskName}" as completed.`);
      await loadTasks(statusFilter);
    } catch (error) {
      showMessage(
        'error',
        extractErrorMessage(error, 'Failed to mark task as completed.')
      );
    }
  };

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.taskName}"?`
    );
    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(task.taskId);
      showMessage('success', 'Task deleted successfully.');
      if (editingTask && editingTask.taskId === task.taskId) {
        setShowForm(false);
        setEditingTask(null);
      }
      await loadTasks(statusFilter);
    } catch (error) {
      showMessage(
        'error',
        extractErrorMessage(error, 'Failed to delete task.')
      );
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="container py-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
          <div>
            <h1 className="dashboard-title mb-1">Task Dashboard</h1>
            <p className="dashboard-subtitle mb-0">
              Create, track, filter, and complete your tasks.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary add-task-btn shadow-sm"
            onClick={handleOpenCreateForm}
          >
            + Add Task
          </button>
        </div>

        <AlertMessage alert={alert} onClose={() => setAlert(null)} />

        <SummaryCards
          totalCount={summary.total}
          pendingCount={summary.pending}
          completedCount={summary.completed}
        />

        {showForm && (
          <TaskForm
            editingTask={editingTask}
            onSubmit={handleSubmitForm}
            onCancel={handleCancelForm}
            isSubmitting={isSubmitting}
          />
        )}

        <div className="card task-list-card border-0 shadow-sm">
          <div className="card-header task-list-header d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
            <h5 className="mb-0 task-list-title">Tasks</h5>
            <StatusFilter
              selectedStatus={statusFilter}
              onChange={(newStatus) => setStatusFilter(newStatus)}
            />
          </div>
          <div className="card-body p-0">
            <TaskTable
              tasks={tasks}
              loading={loading}
              activeFilter={statusFilter}
              onEdit={handleOpenEditForm}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
