import axios from 'axios';
import { API_URL } from '../lib/constants';
import { useAuthStore } from '../store/authStore';

export const http = axios.create({ baseURL: API_URL });

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
