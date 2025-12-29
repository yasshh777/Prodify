// src/api.jsx
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// TASKS
export const getTasks = (userId) => API.get(`/tasks?userId=${userId}`);
export const addTask = (task) => API.post('/tasks', task);
export const updateTask = (id, task) => API.put(`/tasks/${id}`, task);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

// RATINGS
export const submitRating = (data) => API.post('/ratings', data);
export const getRatings = (userId) => API.get(`/ratings?userId=${userId}`);
