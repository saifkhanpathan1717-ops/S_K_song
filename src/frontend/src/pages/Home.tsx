import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Flame, Play, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SongCard } from "../components/ui/SongCard";
import { useAllSongs, useFilterByGenre } from "../hooks/useBackend";
import { usePlayerStore } from "../store/playerStore";
import type { Song } from "../types/music";

const GENRES = [
  "All",
  "Electronic",
  "Psychedelic Pop",
  "Synth-pop",
  "Pop Rock",
  "Disco Pop",
  "Indie Pop",
  "Indie Rock",
  "R&B",
];

function SongCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

function HeroMosaic({ songs }: { songs: Song[] }) {
  const preview = songs.slice(0, 9);
  return (
    <div className="hidden md:grid grid-cols-3 gap-1.5 shrink-0">
      {preview.map((song) => (
        <div
          key={song.id}
          className="w-[72px] h-[72px] rounded-lg overflow-hidden bg-muted shadow-elevated"
        >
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
      ))}
    </div>
  );
}

export function HomePage() {
  const { isAuthenticated } = useInternetIdentity();

  const [activeGenre, setActiveGenre] = useState("All");
  const { data: allSongs = [], isLoading: allLoading } = useAllSongs();
  const { data: filteredSongs = [], isLoading: filterLoading } =
    useFilterByGenre(activeGenre);

  const setQueue = usePlayerStore((s) => s.setQueue);

  const featured = allSongs.slice(0, 6);
  const displaySongs = activeGenre === "All" ? allSongs : filteredSongs;
  const isLoading = activeGenre !== "All" && filterLoading;

  const handlePlayAll = () => {
    if (allSongs.length > 0) setQueue(allSongs, 0);
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Banner */}
      <section
        className="relative overflow-hidden rounded-2xl mx-6 mt-6 border border-border"
        data-ocid="home.hero_section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-card to-background" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 60%, oklch(0.62 0.22 140 / 0.35) 0%, transparent 55%), radial-gradient(circle at 85% 15%, oklch(0.7 0.16 60 / 0.25) 0%, transparent 50%)",
          }}
        />
        <div className="relative px-8 py-12 md:py-14 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="flex-1 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-label text-primary/80">Welcome to</span>
              <h1 className="text-hero font-display mt-1 text-foreground leading-none">
                StreamTune
              </h1>
              <p className="text-base text-muted-foreground mt-3 max-w-sm leading-relaxed">
                Discover, play, and collect the music you love — all in one
                beautiful place.
              </p>
            </motion.div>
            <motion.div
              className="flex gap-3 flex-wrap pt-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <button
                type="button"
                onClick={handlePlayAll}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-elevated"
                data-ocid="home.play_all_button"
              >
                <Play className="w-4 h-4 fill-current" />
                Play All
              </button>
              {!isAuthenticated && (
                <Link
                  to="/profile"
                  data-ocid="home.login_prompt_button"
                  className="flex items-center gap-2 border border-border text-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-muted/60 transition-smooth"
                >
                  Sign in to save favorites
                </Link>
              )}
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            <HeroMosaic songs={allSongs} />
          </motion.div>
        </div>
      </section>

      {/* Featured Songs — horizontal scroll row */}
      <section className="px-6 space-y-4" data-ocid="home.featured_section">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-secondary" />
            <h2 className="text-h3 font-display">Featured Tracks</h2>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-primary text-sm"
            onClick={handlePlayAll}
            data-ocid="home.featured.play_all_button"
          >
            Play all
          </Button>
        </div>
        <div
          className="flex gap-3 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none" }}
          data-ocid="home.featured.list"
        >
          {allLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <div key={i} className="shrink-0 w-44">
                  <SongCardSkeleton />
                </div>
              ))
            : featured.map((song, i) => (
                <div key={song.id} className="shrink-0 w-44">
                  <SongCard
                    song={song}
                    queue={allSongs}
                    variant="grid"
                    data-ocid={`home.featured.item.${i + 1}`}
                  />
                </div>
              ))}
        </div>
      </section>

      {/* Browse by Genre */}
      <section
        className="px-6 space-y-4 py-6 bg-muted/20 rounded-2xl mx-6"
        data-ocid="home.genres_section"
      >
        <h2 className="text-h3 font-display">Browse by Genre</h2>
        <div className="flex flex-wrap gap-2" data-ocid="home.genre.filter">
          {GENRES.map((genre) => (
            <button
              type="button"
              key={genre}
              data-ocid={`home.genre.${genre.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`}
              onClick={() => setActiveGenre(genre)}
              className="transition-smooth"
            >
              <Badge
                variant={activeGenre === genre ? "default" : "outline"}
                className={
                  activeGenre === genre
                    ? "bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 px-4 py-1.5 text-sm font-medium"
                    : "border-border text-muted-foreground cursor-pointer hover:bg-muted/60 hover:text-foreground px-4 py-1.5 text-sm font-medium"
                }
              >
                {genre}
              </Badge>
            </button>
          ))}
        </div>
      </section>

      {/* New Releases / Filtered Grid */}
      <section className="px-6 space-y-4" data-ocid="home.releases_section">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-h3 font-display">
              {activeGenre === "All" ? "New Releases" : activeGenre}
            </h2>
          </div>
          <span className="text-sm text-muted-foreground">
            {displaySongs.length} {displaySongs.length === 1 ? "song" : "songs"}
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              <SongCardSkeleton key={i} />
            ))}
          </div>
        ) : displaySongs.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="home.releases.empty_state"
          >
            <div className="text-5xl mb-4">🎵</div>
            <p className="font-semibold text-foreground">
              No songs in this genre yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Try a different genre or browse all songs
            </p>
            <button
              type="button"
              className="mt-4 text-primary text-sm hover:underline font-medium transition-smooth"
              onClick={() => setActiveGenre("All")}
              data-ocid="home.genre.all.tab"
            >
              Browse all songs
            </button>
          </div>
        ) : (
          <motion.div
            key={activeGenre}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            data-ocid="home.releases.list"
          >
            {displaySongs.map((song, i) => (
              <SongCard
                key={song.id}
                song={song}
                queue={displaySongs}
                variant="grid"
                data-ocid={`home.releases.item.${i + 1}`}
              />
            ))}
          </motion.div>
        )}
      </section>

      {/* Login prompt for unauthenticated users */}
      {!isAuthenticated && (
        <motion.section
          className="mx-6 rounded-2xl bg-card border border-border p-8 text-center space-y-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          data-ocid="home.login_prompt.section"
        >
          <div className="text-4xl">🔒</div>
          <h3 className="text-h3 font-display">Unlock the full experience</h3>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed">
            Sign in to save favorites, create playlists, and sync your library
            across devices.
          </p>
          <Link
            to="/profile"
            data-ocid="home.login_prompt.sign_in_button"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-elevated mt-2"
          >
            Sign in with Internet Identity
          </Link>
        </motion.section>
      )}
    </div>
  );
}
