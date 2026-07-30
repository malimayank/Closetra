import { create } from 'zustand';

type AppState = {
  selectedWardrobeId: string | null;
  setSelectedWardrobeId: (value: string | null) => void;
};

export const useAppStore = create<AppState>((set) => ({
  selectedWardrobeId: null,
  setSelectedWardrobeId: (value) => set({ selectedWardrobeId: value })
}));
