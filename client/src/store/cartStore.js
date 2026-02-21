import { create } from 'zustand';
import { http } from '../api/http';

export const useCartStore = create((set) => ({
  items: [],
  total: 0,
  async fetchCart() {
    const { data } = await http.get('/cart');
    set(data);
  },
  async addItem(payload) {
    const { data } = await http.post('/cart', payload);
    set(data);
  },
  async removeItem(itemId) {
    const { data } = await http.delete(`/cart/${itemId}`);
    set(data);
  }
}));
