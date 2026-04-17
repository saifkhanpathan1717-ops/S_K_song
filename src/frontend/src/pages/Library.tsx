import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Heart, Library, LogIn, Music2, Play, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SongCard } from "../components/ui/SongCard";
import {
  useCreatePlaylist,
  useMyFavorites,
  useMyPlaylists,
  useSongsByIds,
} from "../hooks/useBackend";
import { usePlayerStore } from "../store/playerStore";

// --- Create Playlist Dialog ---
function CreatePlaylistDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const { mutate: createPlaylist, isPending } = useCreatePlaylist();

  const handleCreate = () => {
    if (!name.trim()) return;
    createPlaylist(
      { name: name.trim(), description: description.trim() },
      {
        onSuccess: () => {
          setOpen(false);
          setName("");
          setDescription("");
        },
      },
    );
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setName("");
      setDescription("");
    }
    setOpen(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          type="button"
          data-ocid="library.create_playlist_button"
          variant="outline"
          size="sm"
          className="gap-2 border-primary/40 text-primary hover:bg-primary/10 hover:border-primary/60 transition-smooth"
        >
          <Plus className="w-4 h-4" />
          New Playlist
        </Button>
      </DialogTrigger>
      <DialogContent
        data-ocid="library.create_playlist_dialog"
        className="bg-card border-border"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Create Playlist
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="playlist-name">
              Playlist name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="playlist-name"
              data-ocid="library.playlist_name_input"
              placeholder="My awesome playlist"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-muted/40 border-border focus:border-primary/60"
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="playlist-desc">
              Description{" "}
              <span className="text-muted-foreground text-xs">(optional)</span>
            </Label>
            <Textarea
              id="playlist-desc"
              data-ocid="library.playlist_description_input"
              placeholder="What's this playlist about?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-muted/40 border-border focus:border-primary/60 resize-none"
              rows={3}
            />
          </div>
          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              data-ocid="library.create_cancel_button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              data-ocid="library.create_confirm_button"
              onClick={handleCreate}
              disabled={!name.trim() || isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[90px]"
            >
              {isPending ? "Creating…" : "Create"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// --- Playlist grid card ---
function PlaylistCard({
  playlist,
  index,
}: {
  playlist: {
    id: string;
    name: string;
    description?: string;
    songIds: string[];
  };
  index: number;
}) {
  const GRADIENT_PAIRS = [
    "from-primary/30 to-accent/10",
    "from-secondary/30 to-primary/10",
    "from-chart-2/30 to-chart-1/10",
    "from-chart-3/30 to-chart-2/10",
  ] as const;
  const gradient = GRADIENT_PAIRS[index % GRADIENT_PAIRS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
    >
      <Link
        to="/playlist/$id"
        params={{ id: playlist.id }}
        data-ocid={`library.playlist.item.${index + 1}`}
        className="group flex flex-col bg-card rounded-2xl border border-border hover:border-primary/40 p-4 transition-smooth hover:shadow-elevated"
      >
        <div
          className={`w-full aspect-video rounded-xl bg-gradient-to-br ${gradient} mb-3 flex items-center justify-center transition-smooth group-hover:scale-[1.02]`}
        >
          <Music2 className="w-8 h-8 text-primary/70" />
        </div>
        <p className="font-semibold text-foreground text-sm truncate leading-tight">
          {playlist.name}
        </p>
        {playlist.description && (
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
            {playlist.description}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          {playlist.songIds.length}{" "}
          {playlist.songIds.length === 1 ? "song" : "songs"}
        </p>
      </Link>
    </motion.div>
  );
}

// --- Auth prompt ---
function AuthPrompt() {
  return (
    <div
      data-ocid="library.auth_prompt"
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
        <LogIn className="w-7 h-7 text-primary" />
      </div>
      <h2 className="text-xl font-display font-semibold text-foreground mb-2">
        Sign in to access your library
      </h2>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        Create playlists, save your favorite songs, and pick up where you left
        off.
      </p>
      <Link to="/" data-ocid="library.auth_prompt_link">
        <Button
          type="button"
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
        >
          <LogIn className="w-4 h-4" />
          Go to Home
        </Button>
      </Link>
    </div>
  );
}

// --- Main page ---
export function LibraryPage() {
  const { isAuthenticated } = useInternetIdentity();
  const { data: playlists = [], isLoading: playlistsLoading } =
    useMyPlaylists();
  const { data: favoriteIds = [], isLoading: favLoading } = useMyFavorites();
  const favoriteSongs = useSongsByIds(favoriteIds);
  const setQueue = usePlayerStore((s) => s.setQueue);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Library className="w-7 h-7 text-primary" />
          <h1 className="text-h2 font-display text-foreground">Your Library</h1>
        </div>
        {isAuthenticated && <CreatePlaylistDialog />}
      </div>

      {!isAuthenticated ? (
        <AuthPrompt />
      ) : (
        <Tabs defaultValue="playlists" data-ocid="library.tabs">
          <TabsList className="bg-muted/40 border border-border">
            <TabsTrigger value="playlists" data-ocid="library.playlists_tab">
              Playlists
            </TabsTrigger>
            <TabsTrigger value="favorites" data-ocid="library.favorites_tab">
              Liked Songs
            </TabsTrigger>
          </TabsList>

          {/* Playlists Tab */}
          <TabsContent
            value="playlists"
            className="mt-6"
            data-ocid="library.playlists_section"
          >
            {playlistsLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <Skeleton key={k} className="h-36 rounded-2xl" />
                ))}
              </div>
            ) : playlists.length === 0 ? (
              <motion.div
                data-ocid="library.playlists_empty_state"
                className="text-center py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="w-20 h-20 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-5">
                  <Music2 className="w-9 h-9 text-muted-foreground opacity-60" />
                </div>
                <p className="text-foreground font-semibold text-lg mb-1">
                  No playlists yet
                </p>
                <p className="text-muted-foreground text-sm mb-6">
                  Create your first playlist to organise your music
                </p>
                <CreatePlaylistDialog />
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {playlists.map((playlist, i) => (
                  <PlaylistCard
                    key={playlist.id}
                    playlist={playlist}
                    index={i}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Liked Songs Tab */}
          <TabsContent
            value="favorites"
            className="mt-6"
            data-ocid="library.favorites_section"
          >
            {favLoading ? (
              <div className="space-y-2">
                {[0, 1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-14 rounded-lg" />
                ))}
              </div>
            ) : favoriteSongs.length === 0 ? (
              <motion.div
                data-ocid="library.favorites_empty_state"
                className="text-center py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="w-20 h-20 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-5">
                  <Heart className="w-9 h-9 text-muted-foreground opacity-60" />
                </div>
                <p className="text-foreground font-semibold text-lg mb-1">
                  No liked songs yet
                </p>
                <p className="text-muted-foreground text-sm mb-6">
                  Tap the heart on any song to save it here
                </p>
                <Link to="/search">
                  <Button
                    type="button"
                    data-ocid="library.discover_button"
                    variant="outline"
                    className="border-primary/40 text-primary hover:bg-primary/10"
                  >
                    Discover Songs
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-foreground font-semibold">
                      {favoriteSongs.length}
                    </span>{" "}
                    liked {favoriteSongs.length === 1 ? "song" : "songs"}
                  </p>
                  <button
                    type="button"
                    data-ocid="library.play_favorites_button"
                    onClick={() => setQueue(favoriteSongs, 0)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-smooth"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Play All
                  </button>
                </div>
                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                  {favoriteSongs.map((song, i) => (
                    <SongCard
                      key={song.id}
                      song={song}
                      index={i + 1}
                      queue={favoriteSongs}
                      isFavorite
                      variant="row"
                      data-ocid={`library.favorite.item.${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
