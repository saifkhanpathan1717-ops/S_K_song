import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export type SongId = bigint;
export type PlaylistId = bigint;
export interface Playlist {
    id: PlaylistId;
    ownerId: UserId;
    name: string;
    createdAt: Timestamp;
    description: string;
    songIds: Array<SongId>;
}
export interface User {
    principal: UserId;
    username: string;
    createdAt: Timestamp;
}
export interface Song {
    id: SongId;
    title: string;
    duration: bigint;
    album: string;
    audioUrl: string;
    genre: string;
    artist: string;
    coverUrl: string;
}
export interface backendInterface {
    addSongToPlaylist(playlistId: PlaylistId, songId: SongId): Promise<boolean>;
    createPlaylist(name: string, description: string): Promise<Playlist>;
    deletePlaylist(id: PlaylistId): Promise<boolean>;
    favoriteSong(songId: SongId): Promise<void>;
    filterByGenre(genre: string): Promise<Array<Song>>;
    getAllSongs(): Promise<Array<Song>>;
    getMe(): Promise<User | null>;
    getMyFavorites(): Promise<Array<SongId>>;
    getMyPlaylists(owner: UserId): Promise<Array<Playlist>>;
    getOrCreateUser(): Promise<User>;
    getPlaylistById(id: PlaylistId): Promise<Playlist | null>;
    getSongById(id: SongId): Promise<Song | null>;
    removeSongFromPlaylist(playlistId: PlaylistId, songId: SongId): Promise<boolean>;
    searchSongs(term: string): Promise<Array<Song>>;
    unfavoriteSong(songId: SongId): Promise<void>;
}
