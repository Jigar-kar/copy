import { create } from 'zustand';
import { http } from '../api/http';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  async login(payload) {
    const { data } = await http.post('/auth/login', payload);
    localStorage.setItem('token', data.token);
    set({ user: data.user, token: data.token });
  },
  async register(payload) {
    const { data } = await http.post('/auth/register', payload);
    localStorage.setItem('token', data.token);
    set({ user: data.user, token: data.token });
  },
  async bootstrap() {
    if (!localStorage.getItem('token')) return;
    try {
      const { data } = await http.get('/auth/me');
      set({ user: data, token: localStorage.getItem('token') });
    } catch {
      localStorage.removeItem('token');
      set({ user: null, token: null });
    }
  },
  logout() {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  }
}));
