import axios from 'axios';
import { User, Task, LoginCredentials, AuthResponse, CreateTaskData, UpdateTaskData, TaskFilters } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data as AuthResponse;
  },
  
  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile');
    return response.data as User;
  },
};

export const usersAPI = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get('/users');
    return response.data as User[];
  },
  
  getById: async (id: number): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data as User;
  },
  
  updateAvailability: async (id: number, isAvailable: boolean): Promise<User> => {
    const response = await api.patch(`/users/${id}/availability`, { isAvailable });
    return response.data as User;
  },
};

export const tasksAPI = {
  getAll: async (filters?: TaskFilters): Promise<Task[]> => {
    const response = await api.get('/tasks', { params: filters });
    return response.data as Task[];
  },
  
  getKanban: async (): Promise<Record<string, Task[]>> => {
    const response = await api.get('/tasks/kanban');
    return response.data as Record<string, Task[]>;
  },
  
  getById: async (id: number): Promise<Task> => {
    const response = await api.get(`/tasks/${id}`);
    return response.data as Task;
  },
  
  create: async (data: CreateTaskData): Promise<Task> => {
    const response = await api.post('/tasks', data);
    return response.data as Task;
  },
  
  update: async (id: number, data: UpdateTaskData): Promise<Task> => {
    const response = await api.patch(`/tasks/${id}`, data);
    return response.data as Task;
  },
  
  delete: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};

export default api;
