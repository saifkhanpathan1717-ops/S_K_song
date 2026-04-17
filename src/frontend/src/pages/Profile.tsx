import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Heart, ListMusic, LogIn, LogOut, Music2 } from "lucide-react";
import { SongCard } from "../components/ui/SongCard";
import {
  useMe,
  useMyFavorites,
  useMyPlaylists,
  useSongsByIds,
} from "../hooks/useBackend";

export function ProfilePage() {
  const { data: me, isLoading } = useMe();
  const { data: favoriteIds = [] } = useMyFavorites();
  const { data: playlists = [] } = useMyPlaylists();
  const favoriteSongs = useSongsByIds(favoriteIds);
  const { isAuthenticated, login, clear } = useInternetIdentity();

  const stats = [
    { label: "Playlists", value: playlists.length, icon: ListMusic },
    { label: "Liked Songs", value: favoriteSongs.length, icon: Heart },
    {
      label: "Total Songs",
      value: playlists.reduce((acc, p) => acc + p.songIds.length, 0),
      icon: Music2,
    },
  ];

  return (
    <div className="p-6 space-y-8 animate-fade-in" data-ocid="profile.page">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-gradient-to-br from-primary/10 to-card rounded-2xl border border-border p-6">
        {isLoading ? (
          <Skeleton className="w-24 h-24 rounded-full" />
        ) : (
          <Avatar className="w-24 h-24 border-2 border-primary/30">
            <AvatarFallback className="bg-primary/20 text-primary text-3xl font-display font-bold">
              {me?.name?.[0]?.toUpperCase() ?? "M"}
            </AvatarFallback>
          </Avatar>
        )}

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          ) : (
            <>
              <h1 className="text-h2 font-display text-foreground">
                {me?.name ?? "Music Lover"}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                StreamTune Member
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="secondary" className="text-xs">
                  Internet Computer
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Music Enthusiast
                </Badge>
              </div>
            </>
          )}
        </div>

        {/* Auth button */}
        {isAuthenticated ? (
          <Button
            type="button"
            data-ocid="profile.logout_button"
            variant="outline"
            size="sm"
            onClick={() => clear()}
            className="gap-2 shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive/60 transition-smooth"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        ) : (
          <Button
            type="button"
            data-ocid="profile.login_button"
            size="sm"
            onClick={() => login()}
            className="gap-2 shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
          >
            <LogIn className="w-4 h-4" />
            Login with Internet Identity
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4" data-ocid="profile.stats_section">
        {stats.map(({ label, value, icon: Icon }, i) => (
          <div
            key={label}
            data-ocid={`profile.stat.item.${i + 1}`}
            className="bg-card rounded-2xl border border-border p-5 text-center hover:border-primary/30 transition-smooth"
          >
            <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-display font-bold text-foreground">
              {value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Liked Songs */}
      <section data-ocid="profile.favorites_section">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-h3 font-display text-foreground flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary fill-primary" />
            Liked Songs
          </h2>
          {favoriteSongs.length > 0 && (
            <Badge variant="secondary">{favoriteSongs.length}</Badge>
          )}
        </div>
        {favoriteSongs.length === 0 ? (
          <div
            data-ocid="profile.favorites_empty_state"
            className="text-center py-10 bg-card rounded-2xl border border-border"
          >
            <Heart className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
            <p className="text-foreground font-medium text-sm">
              No liked songs yet
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Heart a song while listening to save it here
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            {favoriteSongs.map((song, i) => (
              <SongCard
                key={song.id}
                song={song}
                index={i + 1}
                queue={favoriteSongs}
                isFavorite={true}
                variant="row"
                data-ocid={`profile.favorite_song.item.${i + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Your Playlists */}
      <section data-ocid="profile.playlists_section">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-h3 font-display text-foreground">
            Your Playlists
          </h2>
          <Link
            to="/library"
            data-ocid="profile.view_all_playlists_link"
            className="text-primary text-sm hover:underline transition-smooth"
          >
            View all
          </Link>
        </div>
        {playlists.length === 0 ? (
          <div
            data-ocid="profile.playlists_empty_state"
            className="text-center py-10 bg-card rounded-2xl border border-border"
          >
            <Music2 className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground text-sm">No playlists yet</p>
            <Link
              to="/library"
              data-ocid="profile.create_playlist_link"
              className="text-primary text-sm hover:underline mt-2 inline-block"
            >
              Create your first playlist →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {playlists.slice(0, 6).map((playlist, i) => (
              <Link
                key={playlist.id}
                to="/playlist/$id"
                params={{ id: playlist.id }}
                data-ocid={`profile.playlist.item.${i + 1}`}
                className="flex items-center gap-4 bg-card rounded-xl border border-border hover:border-primary/30 p-3 transition-smooth group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-smooth">
                  <ListMusic className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm truncate">
                    {playlist.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {playlist.songIds.length}{" "}
                    {playlist.songIds.length === 1 ? "song" : "songs"}
                  </p>
                </div>
                <Badge variant="outline" className="text-xs shrink-0">
                  Open
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="pt-4 border-t border-border text-center text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
