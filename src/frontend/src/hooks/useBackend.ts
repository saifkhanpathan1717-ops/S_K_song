import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Playlist, PlaylistId, Song, SongId, User } from "../types/music";

// Sample data - Bollywood & Hollywood songs
const SAMPLE_SONGS: Song[] = [
  // --- Bollywood ---
  {
    id: "b1",
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    album: "Aashiqui 2",
    genre: "Bollywood",
    duration: 261,
    coverUrl: "https://picsum.photos/seed/Tum-Hi-Ho/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "b2",
    title: "Kesariya",
    artist: "Arijit Singh",
    album: "Brahmastra",
    genre: "Bollywood",
    duration: 270,
    coverUrl: "https://picsum.photos/seed/Kesariya/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "b3",
    title: "Raataan Lambiyan",
    artist: "Jubin Nautiyal & Asees Kaur",
    album: "Shershaah",
    genre: "Bollywood",
    duration: 232,
    coverUrl: "https://picsum.photos/seed/Raataan-Lambiyan/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: "b4",
    title: "Chaiyya Chaiyya",
    artist: "Sukhwinder Singh & Sapna Awasthi",
    album: "Dil Se",
    genre: "Bollywood",
    duration: 301,
    coverUrl: "https://picsum.photos/seed/Chaiyya-Chaiyya/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: "b5",
    title: "Jai Ho",
    artist: "A.R. Rahman",
    album: "Slumdog Millionaire",
    genre: "Bollywood",
    duration: 285,
    coverUrl: "https://picsum.photos/seed/Jai-Ho/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: "b6",
    title: "Dilbar",
    artist: "Neha Kakkar & Dhvani Bhanushali",
    album: "Saaho",
    genre: "Bollywood",
    duration: 212,
    coverUrl: "https://picsum.photos/seed/Dilbar/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
  {
    id: "b7",
    title: "Srivalli",
    artist: "Sid Sriram",
    album: "Pushpa",
    genre: "Bollywood",
    duration: 248,
    coverUrl: "https://picsum.photos/seed/Srivalli/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  },
  {
    id: "b8",
    title: "Naatu Naatu",
    artist: "Rahul Sipligunj & Kaala Bhairava",
    album: "RRR",
    genre: "Bollywood",
    duration: 257,
    coverUrl: "https://picsum.photos/seed/Naatu-Naatu/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  {
    id: "b9",
    title: "Nadaan Parindey",
    artist: "Mohit Chauhan",
    album: "Rockstar",
    genre: "Bollywood",
    duration: 330,
    coverUrl: "https://picsum.photos/seed/Nadaan-Parindey/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  },
  {
    id: "b10",
    title: "Iktara",
    artist: "Kavita Seth & Amitabh Bhattacharya",
    album: "Wake Up Sid",
    genre: "Bollywood",
    duration: 243,
    coverUrl: "https://picsum.photos/seed/Iktara/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  },
  // --- Hollywood ---
  {
    id: "h1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Synth-pop",
    duration: 200,
    coverUrl: "https://picsum.photos/seed/Blinding-Lights/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
  },
  {
    id: "h2",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    genre: "Pop",
    duration: 167,
    coverUrl: "https://picsum.photos/seed/As-It-Was/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
  },
  {
    id: "h3",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    album: "Midnights",
    genre: "Pop",
    duration: 200,
    coverUrl: "https://picsum.photos/seed/Anti-Hero/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
  },
  {
    id: "h4",
    title: "Stay With Me",
    artist: "Sam Smith",
    album: "In the Lonely Hour",
    genre: "Soul",
    duration: 172,
    coverUrl: "https://picsum.photos/seed/Stay-With-Me/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
  },
  {
    id: "h5",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    genre: "Disco Pop",
    duration: 203,
    coverUrl: "https://picsum.photos/seed/Levitating/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
  },
  {
    id: "h6",
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "Pop",
    duration: 234,
    coverUrl: "https://picsum.photos/seed/Shape-of-You/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
  },
  {
    id: "h7",
    title: "Uptown Funk",
    artist: "Bruno Mars ft. Mark Ronson",
    album: "Uptown Special",
    genre: "Funk Pop",
    duration: 270,
    coverUrl: "https://picsum.photos/seed/Uptown-Funk/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3",
  },
  {
    id: "h8",
    title: "Rolling in the Deep",
    artist: "Adele",
    album: "21",
    genre: "Soul",
    duration: 228,
    coverUrl: "https://picsum.photos/seed/Rolling-in-the-Deep/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "h9",
    title: "Happier",
    artist: "Ed Sheeran",
    album: "No.6 Collaborations Project",
    genre: "Pop",
    duration: 207,
    coverUrl: "https://picsum.photos/seed/Happier/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "h10",
    title: "Dynamite",
    artist: "BTS",
    album: "Dynamite",
    genre: "K-Pop",
    duration: 199,
    coverUrl: "https://picsum.photos/seed/Dynamite-BTS/300/300",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

// Mutable in-memory store for sample playlists (simulates backend mutations)
let mutablePlaylists: Playlist[] = [
  {
    id: "pl1",
    name: "Bollywood Hits",
    description: "Best of Hindi film songs",
    owner: "user1",
    songIds: ["b1", "b2", "b3", "b7"],
    createdAt: BigInt(Date.now()),
  },
  {
    id: "pl2",
    name: "Hollywood Bangers",
    description: "Top English pop & R&B hits",
    owner: "user1",
    songIds: ["h1", "h2", "h3", "h5"],
    createdAt: BigInt(Date.now()),
  },
  {
    id: "pl3",
    name: "Naatu Naatu Vibes",
    description: "Dance & energy tracks",
    owner: "user1",
    songIds: ["b8", "b6", "h7", "h10"],
    createdAt: BigInt(Date.now()),
  },
  {
    id: "pl4",
    name: "Soulful Mix",
    description: "Emotional & heartfelt songs",
    owner: "user1",
    songIds: ["b1", "b9", "h4", "h8"],
    createdAt: BigInt(Date.now()),
  },
];

const SAMPLE_PLAYLISTS: Playlist[] = mutablePlaylists;

export function useAllSongs() {
  return useQuery<Song[]>({
    queryKey: ["songs", "all"],
    queryFn: async () => SAMPLE_SONGS,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSearchSongs(term: string) {
  return useQuery<Song[]>({
    queryKey: ["songs", "search", term],
    queryFn: async () => {
      if (!term.trim()) return SAMPLE_SONGS;
      const lower = term.toLowerCase();
      return SAMPLE_SONGS.filter(
        (s) =>
          s.title.toLowerCase().includes(lower) ||
          s.artist.toLowerCase().includes(lower) ||
          s.album.toLowerCase().includes(lower) ||
          s.genre.toLowerCase().includes(lower),
      );
    },
    staleTime: 30 * 1000,
  });
}

export function useFilterByGenre(genre: string) {
  return useQuery<Song[]>({
    queryKey: ["songs", "genre", genre],
    queryFn: async () => {
      if (!genre || genre === "All") return SAMPLE_SONGS;
      return SAMPLE_SONGS.filter((s) => s.genre === genre);
    },
  });
}

export function useMyPlaylists() {
  return useQuery<Playlist[]>({
    queryKey: ["playlists", "mine"],
    queryFn: async () => [...mutablePlaylists],
    staleTime: 0,
  });
}

export function usePlaylistById(id: PlaylistId) {
  return useQuery<Playlist | null>({
    queryKey: ["playlists", "detail", id],
    queryFn: async () => mutablePlaylists.find((p) => p.id === id) ?? null,
    staleTime: 0,
  });
}

// Mutable in-memory favorites store
let mutableFavorites: string[] = ["b1", "b8", "h1", "h3"];

export function useMyFavorites() {
  return useQuery<SongId[]>({
    queryKey: ["favorites"],
    queryFn: async () => [...mutableFavorites],
    staleTime: 0,
  });
}

export function useMe() {
  return useQuery<User | null>({
    queryKey: ["me"],
    queryFn: async () => ({
      id: "user1",
      name: "Music Lover",
      avatarUrl: undefined,
    }),
  });
}

export function useCreatePlaylist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
    }: { name: string; description: string }) => {
      const newPl: Playlist = {
        id: `pl${Date.now()}`,
        name,
        description,
        owner: "user1",
        songIds: [],
        createdAt: BigInt(Date.now()),
      };
      mutablePlaylists = [...mutablePlaylists, newPl];
      return newPl;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["playlists"] });
    },
  });
}

export function useAddSongToPlaylist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      playlistId,
      songId,
    }: { playlistId: PlaylistId; songId: SongId }) => {
      mutablePlaylists = mutablePlaylists.map((p) =>
        p.id === playlistId && !p.songIds.includes(songId)
          ? { ...p, songIds: [...p.songIds, songId] }
          : p,
      );
      return true;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["playlists", "detail", vars.playlistId],
      });
      qc.invalidateQueries({ queryKey: ["playlists", "mine"] });
    },
  });
}

export function useRemoveSongFromPlaylist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      playlistId,
      songId,
    }: { playlistId: PlaylistId; songId: SongId }) => {
      mutablePlaylists = mutablePlaylists.map((p) =>
        p.id === playlistId
          ? { ...p, songIds: p.songIds.filter((s) => s !== songId) }
          : p,
      );
      return true;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["playlists", "detail", vars.playlistId],
      });
      qc.invalidateQueries({ queryKey: ["playlists", "mine"] });
    },
  });
}

export function useDeletePlaylist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: PlaylistId) => {
      mutablePlaylists = mutablePlaylists.filter((p) => p.id !== id);
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["playlists"] });
    },
  });
}

export function useFavoriteSong() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (songId: SongId) => {
      if (!mutableFavorites.includes(songId)) {
        mutableFavorites = [...mutableFavorites, songId];
      }
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}

export function useUnfavoriteSong() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (songId: SongId) => {
      mutableFavorites = mutableFavorites.filter((id) => id !== songId);
      return true;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}

export function useSongsByIds(ids: SongId[]): Song[] {
  return SAMPLE_SONGS.filter((s) => ids.includes(s.id));
}

export function useSongById(id: SongId): Song | undefined {
  return SAMPLE_SONGS.find((s) => s.id === id);
}

export { SAMPLE_SONGS, SAMPLE_PLAYLISTS };
