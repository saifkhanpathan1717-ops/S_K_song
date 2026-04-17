export type SongId = string;
export type PlaylistId = string;
export type UserId = string;

export interface Song {
  id: SongId;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number; // seconds
  coverUrl: string;
  audioUrl: string;
}

export interface Playlist {
  id: PlaylistId;
  name: string;
  description: string;
  owner: UserId;
  songIds: SongId[];
  coverUrl?: string;
  createdAt: bigint;
}

export interface User {
  id: UserId;
  name: string;
  avatarUrl?: string;
}

export interface PlayerState {
  currentTrack: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Song[];
  queueIndex: number;
}
