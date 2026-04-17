import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Music2, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { SongCard } from "../components/ui/SongCard";
import { useAllSongs, useMyFavorites } from "../hooks/useBackend";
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

const GENRE_GRADIENTS: Record<string, string> = {
  Electronic: "from-blue-900/50 to-cyan-900/30",
  "Psychedelic Pop": "from-purple-900/50 to-pink-900/30",
  "Synth-pop": "from-cyan-900/50 to-teal-900/30",
  "Pop Rock": "from-orange-900/50 to-amber-900/30",
  "Disco Pop": "from-pink-900/50 to-rose-900/30",
  "Indie Pop": "from-green-900/50 to-emerald-900/30",
  "Indie Rock": "from-red-900/50 to-orange-900/30",
  "R&B": "from-indigo-900/50 to-violet-900/30",
};

function ResultsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: 12 }, (_, i) => `sk-${i}`).map((k) => (
        <div key={k} className="space-y-2">
          <Skeleton className="aspect-square rounded-xl" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");

  const { data: allSongs = [], isLoading } = useAllSongs();
  const { data: favoriteIds = [] } = useMyFavorites();
  const filteredSongs = useMemo<Song[]>(() => {
    let songs = allSongs;

    if (activeGenre !== "All") {
      songs = songs.filter((s) => s.genre === activeGenre);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      songs = songs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q) ||
          s.genre.toLowerCase().includes(q),
      );
    }

    return songs;
  }, [allSongs, query, activeGenre]);

  const isSearching = query.trim().length > 0;
  const hasFilters = isSearching || activeGenre !== "All";

  const handleClearAll = () => {
    setQuery("");
    setActiveGenre("All");
  };

  const handleGenreClick = (genre: string) => {
    setActiveGenre(genre);
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-8 min-h-full">
      {/* Header */}
      <div>
        <h1 className="text-h2 font-display mb-1">Search</h1>
        <p className="text-sm text-muted-foreground">
          Find songs by title, artist, album, or genre
        </p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-xl" data-ocid="search.input_wrapper">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          data-ocid="search.search_input"
          placeholder="What do you want to listen to?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 pr-10 h-11 bg-card border-border focus-visible:ring-primary text-foreground placeholder:text-muted-foreground rounded-full"
          aria-label="Search songs"
        />
        {isSearching && (
          <button
            type="button"
            onClick={() => setQuery("")}
            data-ocid="search.clear_input_button"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-smooth"
            aria-label="Clear search text"
          >
            <X className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Genre Chips */}
      <div
        className="flex flex-wrap gap-2"
        aria-label="Filter by genre"
        data-ocid="search.genre_filters"
      >
        {GENRES.map((genre, i) => (
          <button
            key={genre}
            type="button"
            data-ocid={`search.genre.${i + 1}`}
            aria-pressed={activeGenre === genre}
            onClick={() => handleGenreClick(genre)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border",
              activeGenre === genre
                ? "bg-primary text-primary-foreground border-primary shadow-subtle"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
            )}
          >
            {genre}
          </button>
        ))}

        {hasFilters && (
          <button
            type="button"
            onClick={handleClearAll}
            data-ocid="search.clear_filters_button"
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border border-destructive/40 text-destructive hover:bg-destructive/10 flex items-center gap-1.5"
            aria-label="Clear all filters"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Results count / status line */}
      {!isLoading && hasFilters && (
        <div className="flex items-center gap-2 -mt-2">
          <span className="text-sm text-muted-foreground">
            {filteredSongs.length === 0
              ? "No results"
              : `${filteredSongs.length} song${filteredSongs.length === 1 ? "" : "s"}`}
          </span>
          {filteredSongs.length > 0 && (
            <Badge
              variant="secondary"
              className="text-xs"
              data-ocid="search.active_filter_badge"
            >
              {activeGenre !== "All" && isSearching
                ? `${activeGenre} · "${query}"`
                : activeGenre !== "All"
                  ? activeGenre
                  : `"${query}"`}
            </Badge>
          )}
        </div>
      )}

      {/* Main content area */}
      {isLoading ? (
        <ResultsSkeleton />
      ) : !hasFilters ? (
        /* Browse Genres — shown when nothing is typed */
        <section data-ocid="search.browse_section">
          <h2 className="text-h3 font-display mb-4">Browse Genres</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {GENRES.filter((g) => g !== "All").map((genre, i) => (
              <motion.button
                key={genre}
                type="button"
                data-ocid={`search.browse_genre.item.${i + 1}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleGenreClick(genre)}
                className={cn(
                  "relative h-24 rounded-xl overflow-hidden bg-gradient-to-br border border-border/50 text-left p-4",
                  "hover:scale-[1.02] transition-smooth cursor-pointer",
                  GENRE_GRADIENTS[genre] ?? "from-muted to-card",
                )}
              >
                <Music2 className="w-6 h-6 text-foreground/40 absolute bottom-3 right-3" />
                <span className="text-sm font-bold text-foreground relative z-10">
                  {genre}
                </span>
                <span className="text-xs text-muted-foreground block mt-0.5">
                  {allSongs.filter((s) => s.genre === genre).length} songs
                </span>
              </motion.button>
            ))}
          </div>
        </section>
      ) : filteredSongs.length === 0 ? (
        /* Empty state */
        <div
          className="flex flex-col items-center justify-center py-24 gap-4 text-center"
          data-ocid="search.empty_state"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="text-foreground font-semibold text-lg">
              No songs found
            </p>
            <p className="text-muted-foreground text-sm mt-1 max-w-xs">
              {isSearching
                ? `No results for "${query}"${activeGenre !== "All" ? ` in ${activeGenre}` : ""}. Try a different search.`
                : `No songs in the ${activeGenre} genre yet.`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearAll}
            data-ocid="search.empty_state_clear_button"
            className="mt-2 px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90"
          >
            Clear filters
          </button>
        </div>
      ) : (
        /* Results grid */
        <motion.div
          key={`${query}-${activeGenre}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          data-ocid="search.results_list"
        >
          {filteredSongs.map((song, i) => (
            <SongCard
              key={song.id}
              song={song}
              index={i + 1}
              queue={filteredSongs}
              isFavorite={favoriteIds.includes(song.id)}
              variant="grid"
              data-ocid={`search.item.${i + 1}`}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
