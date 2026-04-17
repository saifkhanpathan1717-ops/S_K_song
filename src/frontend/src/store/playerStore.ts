import { create } from "zustand";
import type { Song } from "../types/music";

interface PlayerStore {
  currentTrack: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Song[];
  queueIndex: number;
  isShuffle: boolean;

  // Actions
  play: () => void;
  pause: () => void;
  toggle: () => void;
  toggleShuffle: () => void;
  setTrack: (song: Song) => void;
  setQueue: (songs: Song[], startIndex?: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  volume: 0.8,
  currentTime: 0,
  duration: 0,
  queue: [],
  queueIndex: 0,
  isShuffle: false,

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),
  toggleShuffle: () => set((s) => ({ isShuffle: !s.isShuffle })),

  setTrack: (song) => {
    const { queue } = get();
    const idx = queue.findIndex((s) => s.id === song.id);
    set({
      currentTrack: song,
      isPlaying: true,
      currentTime: 0,
      queueIndex: idx >= 0 ? idx : 0,
    });
  },

  setQueue: (songs, startIndex = 0) => {
    set({
      queue: songs,
      queueIndex: startIndex,
      currentTrack: songs[startIndex] ?? null,
      isPlaying: songs.length > 0,
      currentTime: 0,
    });
  },

  nextTrack: () => {
    const { queue, queueIndex, isShuffle } = get();
    let nextIdx: number;
    if (isShuffle && queue.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * queue.length);
      } while (nextIdx === queueIndex);
    } else {
      nextIdx = (queueIndex + 1) % queue.length;
    }
    if (queue[nextIdx]) {
      set({
        queueIndex: nextIdx,
        currentTrack: queue[nextIdx],
        currentTime: 0,
        isPlaying: true,
      });
    }
  },

  prevTrack: () => {
    const { queue, queueIndex, currentTime } = get();
    if (currentTime > 3) {
      set({ currentTime: 0 });
      return;
    }
    const prevIdx = (queueIndex - 1 + queue.length) % queue.length;
    if (queue[prevIdx]) {
      set({
        queueIndex: prevIdx,
        currentTrack: queue[prevIdx],
        currentTime: 0,
        isPlaying: true,
      });
    }
  },

  seek: (time) => set({ currentTime: time }),
  setVolume: (volume) => set({ volume }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
}));
