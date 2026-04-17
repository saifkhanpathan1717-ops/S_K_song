import { r as reactExports, a as useAllSongs, e as useMyFavorites, j as jsxRuntimeExports, f as Search, g as cn, M as Music2, S as Skeleton } from "./index-DrUQKFQI.js";
import { B as Badge } from "./badge-BHVPCe07.js";
import { I as Input, X } from "./input-Ds2gAkSd.js";
import { S as SongCard } from "./SongCard-CCszMunR.js";
import { m as motion } from "./proxy-7jO_4AHA.js";
const GENRES = [
  "All",
  "Electronic",
  "Psychedelic Pop",
  "Synth-pop",
  "Pop Rock",
  "Disco Pop",
  "Indie Pop",
  "Indie Rock",
  "R&B"
];
const GENRE_GRADIENTS = {
  Electronic: "from-blue-900/50 to-cyan-900/30",
  "Psychedelic Pop": "from-purple-900/50 to-pink-900/30",
  "Synth-pop": "from-cyan-900/50 to-teal-900/30",
  "Pop Rock": "from-orange-900/50 to-amber-900/30",
  "Disco Pop": "from-pink-900/50 to-rose-900/30",
  "Indie Pop": "from-green-900/50 to-emerald-900/30",
  "Indie Rock": "from-red-900/50 to-orange-900/30",
  "R&B": "from-indigo-900/50 to-violet-900/30"
};
function ResultsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4", children: Array.from({ length: 12 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
  ] }, k)) });
}
function SearchPage() {
  const [query, setQuery] = reactExports.useState("");
  const [activeGenre, setActiveGenre] = reactExports.useState("All");
  const { data: allSongs = [], isLoading } = useAllSongs();
  const { data: favoriteIds = [] } = useMyFavorites();
  const filteredSongs = reactExports.useMemo(() => {
    let songs = allSongs;
    if (activeGenre !== "All") {
      songs = songs.filter((s) => s.genre === activeGenre);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      songs = songs.filter(
        (s) => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.album.toLowerCase().includes(q) || s.genre.toLowerCase().includes(q)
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
  const handleGenreClick = (genre) => {
    setActiveGenre(genre);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 p-6 pb-8 min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-h2 font-display mb-1", children: "Search" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Find songs by title, artist, album, or genre" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-xl", "data-ocid": "search.input_wrapper", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "search",
          "data-ocid": "search.search_input",
          placeholder: "What do you want to listen to?",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          className: "pl-9 pr-10 h-11 bg-card border-border focus-visible:ring-primary text-foreground placeholder:text-muted-foreground rounded-full",
          "aria-label": "Search songs"
        }
      ),
      isSearching && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setQuery(""),
          "data-ocid": "search.clear_input_button",
          className: "absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-smooth",
          "aria-label": "Clear search text",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 text-muted-foreground" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap gap-2",
        "aria-label": "Filter by genre",
        "data-ocid": "search.genre_filters",
        children: [
          GENRES.map((genre, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `search.genre.${i + 1}`,
              "aria-pressed": activeGenre === genre,
              onClick: () => handleGenreClick(genre),
              className: cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border",
                activeGenre === genre ? "bg-primary text-primary-foreground border-primary shadow-subtle" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              ),
              children: genre
            },
            genre
          )),
          hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleClearAll,
              "data-ocid": "search.clear_filters_button",
              className: "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth border border-destructive/40 text-destructive hover:bg-destructive/10 flex items-center gap-1.5",
              "aria-label": "Clear all filters",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                "Clear all"
              ]
            }
          )
        ]
      }
    ),
    !isLoading && hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 -mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: filteredSongs.length === 0 ? "No results" : `${filteredSongs.length} song${filteredSongs.length === 1 ? "" : "s"}` }),
      filteredSongs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "text-xs",
          "data-ocid": "search.active_filter_badge",
          children: activeGenre !== "All" && isSearching ? `${activeGenre} · "${query}"` : activeGenre !== "All" ? activeGenre : `"${query}"`
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ResultsSkeleton, {}) : !hasFilters ? (
      /* Browse Genres — shown when nothing is typed */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "search.browse_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-h3 font-display mb-4", children: "Browse Genres" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3", children: GENRES.filter((g) => g !== "All").map((genre, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            "data-ocid": `search.browse_genre.item.${i + 1}`,
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.04 },
            onClick: () => handleGenreClick(genre),
            className: cn(
              "relative h-24 rounded-xl overflow-hidden bg-gradient-to-br border border-border/50 text-left p-4",
              "hover:scale-[1.02] transition-smooth cursor-pointer",
              GENRE_GRADIENTS[genre] ?? "from-muted to-card"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-6 h-6 text-foreground/40 absolute bottom-3 right-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground relative z-10", children: genre }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground block mt-0.5", children: [
                allSongs.filter((s) => s.genre === genre).length,
                " songs"
              ] })
            ]
          },
          genre
        )) })
      ] })
    ) : filteredSongs.length === 0 ? (
      /* Empty state */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
          "data-ocid": "search.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-lg", children: "No songs found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 max-w-xs", children: isSearching ? `No results for "${query}"${activeGenre !== "All" ? ` in ${activeGenre}` : ""}. Try a different search.` : `No songs in the ${activeGenre} genre yet.` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleClearAll,
                "data-ocid": "search.empty_state_clear_button",
                className: "mt-2 px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90",
                children: "Clear filters"
              }
            )
          ]
        }
      )
    ) : (
      /* Results grid */
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.2 },
          className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4",
          "data-ocid": "search.results_list",
          children: filteredSongs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            SongCard,
            {
              song,
              index: i + 1,
              queue: filteredSongs,
              isFavorite: favoriteIds.includes(song.id),
              variant: "grid",
              "data-ocid": `search.item.${i + 1}`
            },
            song.id
          ))
        },
        `${query}-${activeGenre}`
      )
    )
  ] });
}
export {
  SearchPage
};
