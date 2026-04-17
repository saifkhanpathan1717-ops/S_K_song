import type { backendInterface } from "../backend";

const sampleSongs = [
  {
    id: BigInt(1),
    title: "Neon Nights",
    artist: "The Midnight",
    album: "Monsters",
    genre: "Synthwave",
    duration: BigInt(234),
    audioUrl: "https://example.com/audio/neon-nights.mp3",
    coverUrl: "https://picsum.photos/seed/song1/300/300",
  },
  {
    id: BigInt(2),
    title: "Blade Runner",
    artist: "Kavinsky",
    album: "OutRun",
    genre: "Synthwave",
    duration: BigInt(198),
    audioUrl: "https://example.com/audio/blade-runner.mp3",
    coverUrl: "https://picsum.photos/seed/song2/300/300",
  },
  {
    id: BigInt(3),
    title: "Stranger Things",
    artist: "Kyle Dixon & Michael Stein",
    album: "Stranger Things OST",
    genre: "Ambient",
    duration: BigInt(312),
    audioUrl: "https://example.com/audio/stranger-things.mp3",
    coverUrl: "https://picsum.photos/seed/song3/300/300",
  },
  {
    id: BigInt(4),
    title: "Electric Youth",
    artist: "Debbie Gibson",
    album: "Electric Youth",
    genre: "Pop",
    duration: BigInt(270),
    audioUrl: "https://example.com/audio/electric-youth.mp3",
    coverUrl: "https://picsum.photos/seed/song4/300/300",
  },
  {
    id: BigInt(5),
    title: "Running in the Night",
    artist: "FM-84",
    album: "Atlas",
    genre: "Synthwave",
    duration: BigInt(289),
    audioUrl: "https://example.com/audio/running-night.mp3",
    coverUrl: "https://picsum.photos/seed/song5/300/300",
  },
  {
    id: BigInt(6),
    title: "Outro",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    genre: "Electronic",
    duration: BigInt(320),
    audioUrl: "https://example.com/audio/outro.mp3",
    coverUrl: "https://picsum.photos/seed/song6/300/300",
  },
];

const samplePlaylists = [
  {
    id: BigInt(1),
    name: "Synthwave Drives",
    description: "Perfect for night drives",
    ownerId: { toText: () => "user-1" } as any,
    createdAt: BigInt(Date.now() * 1000000),
    songIds: [BigInt(1), BigInt(2), BigInt(5)],
  },
  {
    id: BigInt(2),
    name: "Chill Vibes",
    description: "Relax and unwind",
    ownerId: { toText: () => "user-1" } as any,
    createdAt: BigInt(Date.now() * 1000000),
    songIds: [BigInt(3), BigInt(6)],
  },
];

const sampleUser = {
  principal: { toText: () => "user-1" } as any,
  username: "music_lover",
  createdAt: BigInt(Date.now() * 1000000),
};

export const mockBackend: backendInterface = {
  addSongToPlaylist: async () => true,
  createPlaylist: async (name, description) => ({
    id: BigInt(3),
    name,
    description,
    ownerId: { toText: () => "user-1" } as any,
    createdAt: BigInt(Date.now() * 1000000),
    songIds: [],
  }),
  deletePlaylist: async () => true,
  favoriteSong: async () => undefined,
  filterByGenre: async (genre) =>
    sampleSongs.filter((s) => s.genre.toLowerCase() === genre.toLowerCase()),
  getAllSongs: async () => sampleSongs,
  getMe: async () => sampleUser,
  getMyFavorites: async () => [BigInt(1), BigInt(3)],
  getMyPlaylists: async () => samplePlaylists,
  getOrCreateUser: async () => sampleUser,
  getPlaylistById: async (id) =>
    samplePlaylists.find((p) => p.id === id) ?? null,
  getSongById: async (id) => sampleSongs.find((s) => s.id === id) ?? null,
  removeSongFromPlaylist: async () => true,
  searchSongs: async (term) =>
    sampleSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(term.toLowerCase()) ||
        s.artist.toLowerCase().includes(term.toLowerCase())
    ),
  unfavoriteSong: async () => undefined,
};
