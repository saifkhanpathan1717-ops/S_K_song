import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Music2,
  Play,
  Plus,
  Search,
  Shuffle,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { SongCard } from "../components/ui/SongCard";
import {
  SAMPLE_SONGS,
  useAddSongToPlaylist,
  useDeletePlaylist,
  useMe,
  useMyFavorites,
  usePlaylistById,
  useRemoveSongFromPlaylist,
  useSongsByIds,
} from "../hooks/useBackend";
import { usePlayerStore } from "../store/playerStore";
import type { Song } from "../types/music";

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatTotalDuration(songs: Song[]) {
  const total = songs.reduce((acc, s) => acc + s.duration, 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

export function PlaylistPage() {
  const { id } = useParams({ from: "/layout/playlist/$id" });
  const navigate = useNavigate();
  const { data: playlist, isLoading } = usePlaylistById(id);
  const { data: favoriteIds = [] } = useMyFavorites();
  const { data: me } = useMe();
  const songs = useSongsByIds(playlist?.songIds ?? []);
  const setQueue = usePlayerStore((s) => s.setQueue);

  const removeSong = useRemoveSongFromPlaylist();
  const deletePlaylist = useDeletePlaylist();
  const addSong = useAddSongToPlaylist();

  const [addSearch, setAddSearch] = useState("");

  const isOwner = me?.id === playlist?.owner;

  const availableSongs = SAMPLE_SONGS.filter(
    (s) =>
      !(playlist?.songIds ?? []).includes(s.id) &&
      (addSearch.trim() === "" ||
        s.title.toLowerCase().includes(addSearch.toLowerCase()) ||
        s.artist.toLowerCase().includes(addSearch.toLowerCase())),
  );

  const firstSongCover = songs[0]?.coverUrl;

  if (isLoading) {
    return (
      <div className="p-6 space-y-6" data-ocid="playlist.loading_state">
        <Skeleton className="h-56 rounded-2xl" />
        <div className="space-y-2">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-14 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div data-ocid="playlist.not_found" className="p-6 text-center py-16">
        <Music2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-foreground font-semibold mb-2">Playlist not found</p>
        <Link to="/library" className="text-primary text-sm hover:underline">
          Back to Library
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" data-ocid="playlist.page">
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-primary/20 to-background px-6 pt-6 pb-8">
        <Link
          to="/library"
          data-ocid="playlist.back_link"
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </Link>

        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
          {/* Cover Art */}
          <div className="w-44 h-44 rounded-2xl shadow-elevated overflow-hidden shrink-0 bg-gradient-to-br from-primary/30 to-muted">
            {firstSongCover ? (
              <img
                src={firstSongCover}
                alt={playlist.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Music2 className="w-16 h-16 text-primary/50" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
              Playlist
            </p>
            <h1 className="text-h2 font-display text-foreground mb-2 break-words">
              {playlist.name}
            </h1>
            {playlist.description && (
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                {playlist.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <Badge variant="secondary" className="text-xs">
                {songs.length} {songs.length === 1 ? "song" : "songs"}
              </Badge>
              {songs.length > 0 && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTotalDuration(songs)}
                </span>
              )}
              {isOwner && (
                <span className="text-primary text-xs font-medium">
                  Your playlist
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-6 flex-wrap">
          <button
            type="button"
            data-ocid="playlist.play_button"
            onClick={() => songs.length > 0 && setQueue(songs, 0)}
            disabled={songs.length === 0}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-subtle disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            Play All
          </button>
          <button
            type="button"
            data-ocid="playlist.shuffle_button"
            onClick={() => {
              if (songs.length === 0) return;
              const shuffled = [...songs].sort(() => Math.random() - 0.5);
              setQueue(shuffled, 0);
            }}
            disabled={songs.length === 0}
            className="flex items-center gap-2 bg-muted/60 text-foreground px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-muted transition-smooth disabled:opacity-50"
          >
            <Shuffle className="w-4 h-4" />
            Shuffle
          </button>

          {isOwner && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button
                  type="button"
                  data-ocid="playlist.delete_button"
                  className="flex items-center gap-2 ml-auto bg-destructive/10 text-destructive px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-destructive/20 transition-smooth"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Playlist
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent data-ocid="playlist.delete_dialog">
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete "{playlist.name}"?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete the playlist and cannot be
                    undone. Your songs won't be affected.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-ocid="playlist.delete_cancel_button">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    data-ocid="playlist.delete_confirm_button"
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={async () => {
                      await deletePlaylist.mutateAsync(id);
                      navigate({ to: "/library" });
                    }}
                  >
                    Delete Playlist
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>

      {/* Track List */}
      <div className="px-6 pb-6">
        {songs.length === 0 ? (
          <div data-ocid="playlist.empty_state" className="text-center py-12">
            <Music2 className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-foreground font-medium mb-1">
              No songs in this playlist yet
            </p>
            <p className="text-muted-foreground text-sm">
              Search below to add songs and start listening
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {/* Column header */}
            <div className="grid grid-cols-[32px_40px_1fr_auto_auto] gap-3 px-3 py-2 border-b border-border text-xs text-muted-foreground font-semibold uppercase tracking-wider">
              <span className="text-center">#</span>
              <span />
              <span>Title</span>
              <span className="hidden md:block">Genre</span>
              <span className="w-10 text-right">Time</span>
            </div>
            {songs.map((song, i) => (
              <div
                key={song.id}
                className="group/row relative flex items-center"
                data-ocid={`playlist.song.item.${i + 1}`}
              >
                <div className="flex-1 min-w-0">
                  <SongCard
                    song={song}
                    index={i + 1}
                    queue={songs}
                    isFavorite={favoriteIds.includes(song.id)}
                    variant="row"
                  />
                </div>
                {isOwner && (
                  <button
                    type="button"
                    data-ocid={`playlist.song.remove_button.${i + 1}`}
                    onClick={() =>
                      removeSong.mutate({ playlistId: id, songId: song.id })
                    }
                    className="shrink-0 mr-2 p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth opacity-0 group-hover/row:opacity-100"
                    aria-label={`Remove ${song.title} from playlist`}
                    title="Remove from playlist"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Songs Section (owner only) */}
      {isOwner && (
        <div className="px-6 pb-8" data-ocid="playlist.add_songs_section">
          <h2 className="text-h3 font-display text-foreground mb-1">
            Add Songs
          </h2>
          <p className="text-muted-foreground text-sm mb-4">
            Search and add songs to your playlist
          </p>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search songs by title or artist…"
              value={addSearch}
              onChange={(e) => setAddSearch(e.target.value)}
              className="pl-9 bg-card border-border"
              data-ocid="playlist.add_songs_search_input"
            />
          </div>

          {availableSongs.length === 0 ? (
            <div
              data-ocid="playlist.add_songs_empty_state"
              className="text-center py-8 text-muted-foreground text-sm"
            >
              {addSearch
                ? "No songs match your search"
                : "All songs are already in this playlist"}
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {availableSongs.slice(0, 20).map((song, i) => (
                <div
                  key={song.id}
                  className="group/add flex items-center"
                  data-ocid={`playlist.available_song.item.${i + 1}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 px-3 py-2">
                      <div className="w-10 h-10 rounded overflow-hidden shrink-0 bg-muted">
                        <img
                          src={song.coverUrl}
                          alt={song.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/images/placeholder.svg";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {song.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {song.artist} · {song.genre}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground tabular-nums shrink-0 hidden sm:block">
                        {formatDuration(song.duration)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-ocid={`playlist.add_song_button.${i + 1}`}
                    onClick={() =>
                      addSong.mutate({ playlistId: id, songId: song.id })
                    }
                    disabled={addSong.isPending}
                    className="shrink-0 mr-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-smooth text-xs font-semibold disabled:opacity-50"
                    aria-label={`Add ${song.title} to playlist`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
