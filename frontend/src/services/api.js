import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to all requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
};

// Mission endpoints
export const missionService = {
  getAll: (userId) => apiClient.get(`/missions?userId=${userId}`),
  getById: (id) => apiClient.get(`/missions/${id}`),
  create: (data) => apiClient.post('/missions', data),
  update: (id, data) => apiClient.put(`/missions/${id}`, data),
  delete: (id) => apiClient.delete(`/missions/${id}`),
};

// Telemetry endpoints
export const telemetryService = {
  getMissionTelemetry: (missionId) => apiClient.get(`/telemetry/mission/${missionId}`),
  getLatestDroneTelemetry: (droneId) => apiClient.get(`/telemetry/drone/${droneId}/latest`),
  create: (data) => apiClient.post('/telemetry', data),
};

// User endpoints
export const userService = {
  getProfile: (userId) => apiClient.get(`/users/${userId}`),
  updateProfile: (userId, data) => apiClient.put(`/users/${userId}`, data),
};
