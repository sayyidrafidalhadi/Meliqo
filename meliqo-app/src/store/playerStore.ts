import { create } from 'zustand';
import type { Track, PlayerState } from '../types/content';

interface PlayerStore {
  currentTrack: Track | null;
  queue: Track[];
  queueIndex: number;
  state: PlayerState;
  position: number;
  duration: number;
  isMiniPlayer: boolean;

  play: (track: Track, queue?: Track[]) => void;
  pause: () => void;
  resume: () => void;
  next: () => void;
  previous: () => void;
  seek: (position: number) => void;
  setPosition: (position: number) => void;
  setDuration: (duration: number) => void;
  toggleMiniPlayer: () => void;
  clearQueue: () => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentTrack: null,
  queue: [],
  queueIndex: -1,
  state: 'idle',
  position: 0,
  duration: 0,
  isMiniPlayer: false,

  play: (track, queue) => {
    const q = queue ?? [track];
    const idx = q.findIndex((t) => t.id === track.id);
    set({
      currentTrack: track,
      queue: q,
      queueIndex: idx >= 0 ? idx : 0,
      state: 'playing',
      position: 0,
      isMiniPlayer: true,
    });
  },

  pause: () => set({ state: 'paused' }),
  resume: () => set({ state: 'playing' }),

  next: () => {
    const { queue, queueIndex } = get();
    if (queueIndex < queue.length - 1) {
      const nextIdx = queueIndex + 1;
      set({
        currentTrack: queue[nextIdx],
        queueIndex: nextIdx,
        state: 'playing',
        position: 0,
      });
    } else {
      set({ state: 'idle', isMiniPlayer: false });
    }
  },

  previous: () => {
    const { queue, queueIndex, position } = get();
    if (position > 3 && queueIndex >= 0) {
      set({ position: 0 });
      return;
    }
    if (queueIndex > 0) {
      const prevIdx = queueIndex - 1;
      set({
        currentTrack: queue[prevIdx],
        queueIndex: prevIdx,
        state: 'playing',
        position: 0,
      });
    }
  },

  seek: (position) => set({ position }),
  setPosition: (position) => set({ position }),
  setDuration: (duration) => set({ duration }),
  toggleMiniPlayer: () => set((s) => ({ isMiniPlayer: !s.isMiniPlayer })),
  clearQueue: () => set({ queue: [], queueIndex: -1, currentTrack: null, state: 'idle', isMiniPlayer: false }),
}));
