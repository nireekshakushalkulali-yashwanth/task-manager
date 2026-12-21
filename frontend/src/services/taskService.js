import axios from 'axios';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllTasks = async () => {
  const response = await apiClient.get('/tasks');
  return response.data;
};

export const getTaskById = async (taskId) => {
  const response = await apiClient.get(`/tasks/${taskId}`);
  return response.data;
};

export const getTasksByStatus = async (status) => {
  const response = await apiClient.get(`/tasks/status/${status}`);
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await apiClient.post('/tasks', taskData);
  return response.data;
};

export const updateTask = async (taskId, taskData) => {
  const response = await apiClient.put(`/tasks/${taskId}`, taskData);
  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await apiClient.delete(`/tasks/${taskId}`);
  return response.data;
};

export const extractErrorMessage = (error, fallbackMessage) => {
  const data = error?.response?.data;
  if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
    const messages = Object.values(data.fieldErrors).filter(Boolean);
    if (messages.length > 0) {
      return messages.join(' ');
    }
  }
  if (data?.message) {
    return data.message;
  }
  if (error?.message === 'Network Error') {
    return 'Unable to connect to the backend server. Please verify the API is running and CORS is configured.';
  }
  return fallbackMessage;
};
