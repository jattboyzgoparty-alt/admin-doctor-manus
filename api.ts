import axios, { AxiosInstance } from 'axios';
import { useAuthStore } from '../store/authStore';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

let apiClient: AxiosInstance;

export function initializeApiClient() {
  apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Add token to requests
  apiClient.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Handle 401 responses
  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        useAuthStore.getState().logout();
      }
      return Promise.reject(error);
    }
  );

  return apiClient;
}

export function getApiClient() {
  if (!apiClient) {
    initializeApiClient();
  }
  return apiClient;
}

// Auth API
export const authAPI = {
  register: (email: string, password: string, firstName: string, lastName: string) =>
    getApiClient().post('/auth/register', { email, password, firstName, lastName }),
  login: (email: string, password: string) =>
    getApiClient().post('/auth/login', { email, password }),
  getMe: () => getApiClient().get('/auth/me'),
};

// Tasks API
export const tasksAPI = {
  getAll: () => getApiClient().get('/tasks'),
  getOne: (id: string) => getApiClient().get(`/tasks/${id}`),
  create: (data: any) => getApiClient().post('/tasks', data),
  update: (id: string, data: any) => getApiClient().put(`/tasks/${id}`, data),
  delete: (id: string) => getApiClient().delete(`/tasks/${id}`),
};

// Tags API
export const tagsAPI = {
  getAll: () => getApiClient().get('/tags'),
  create: (data: any) => getApiClient().post('/tags', data),
  update: (id: string, data: any) => getApiClient().put(`/tags/${id}`, data),
  delete: (id: string) => getApiClient().delete(`/tags/${id}`),
};

// Attachments API
export const attachmentsAPI = {
  upload: (taskId: string, data: any) =>
    getApiClient().post(`/attachments/${taskId}`, data),
  get: (taskId: string, attachmentId: string) =>
    getApiClient().get(`/attachments/${taskId}/${attachmentId}`),
  delete: (taskId: string, attachmentId: string) =>
    getApiClient().delete(`/attachments/${taskId}/${attachmentId}`),
};
