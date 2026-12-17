import axios from 'axios';

const envBaseUrl = (
  import.meta as ImportMeta & { env?: { VITE_API_BASE_URL?: string } }
).env?.VITE_API_BASE_URL;

export const API_BASE_URL = (envBaseUrl || 'http://localhost:8081/api').replace(
  /\/+$/,
  ''
);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('codeacademy_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('codeacademy_token');
      localStorage.removeItem('codeacademy_user');
      window.dispatchEvent(new Event('codeacademy:auth-changed'));
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; error?: string; errors?: Record<string, string> }
      | undefined;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (data?.errors && typeof data.errors === 'object') {
      const firstMsg = Object.values(data.errors)[0];
      if (firstMsg) return firstMsg;
    }
    if (error.message) return error.message;
  }
  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}

export function unwrapList<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object' && 'content' in data) {
    const content = (data as { content?: unknown }).content;
    if (Array.isArray(content)) return content as T[];
  }
  return [];
}

export default api;
