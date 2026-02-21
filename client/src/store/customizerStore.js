import { create } from 'zustand';

export const useCustomizerStore = create((set) => ({
  metalColor: 'gold',
  gemstoneColor: 'white',
  size: 6,
  stoneCarat: 0.5,
  engraving: '',
  setField: (key, value) => set({ [key]: value })
}));
