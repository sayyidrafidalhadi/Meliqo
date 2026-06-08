import { create } from 'zustand';

interface PremiumStore {
  isPremium: boolean;
  setPremium: (v: boolean) => void;
}

export const usePremiumStore = create<PremiumStore>((set) => ({
  isPremium: false,
  setPremium: (v) => set({ isPremium: v }),
}));
