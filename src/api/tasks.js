import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/bfhl`,
});

export const getTasks = async (status, minImportance) => {
  const params = {};
  if (status && status !== 'all') {
    params.status = status;
  }
  if (minImportance) {
    params.minImportance = minImportance;
  }
  const response = await api.get('/tasks', { params });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await api.patch(`/tasks/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

export const getStats = async () => {
  const response = await api.get('/tasks/stats');
  return response.data;
};
