import { c as createLucideIcon, u as useInternetIdentity, r as reactExports, a as useAllSongs, b as useFilterByGenre, d as usePlayerStore, j as jsxRuntimeExports, P as Play, L as Link, S as Skeleton } from "./index-DrUQKFQI.js";
import { B as Badge } from "./badge-BHVPCe07.js";
import { B as Button } from "./button-CxH5mrqR.js";
import { S as SongCard } from "./SongCard-CCszMunR.js";
import { m as motion } from "./proxy-7jO_4AHA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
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
function SongCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
    ] })
  ] });
}
function HeroMosaic({ songs }) {
  const preview = songs.slice(0, 9);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:grid grid-cols-3 gap-1.5 shrink-0", children: preview.map((song) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-[72px] h-[72px] rounded-lg overflow-hidden bg-muted shadow-elevated",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: song.coverUrl,
          alt: song.title,
          className: "w-full h-full object-cover",
          onError: (e) => {
            e.target.src = "/assets/images/placeholder.svg";
          }
        }
      )
    },
    song.id
  )) });
}
function HomePage() {
  const { isAuthenticated } = useInternetIdentity();
  const [activeGenre, setActiveGenre] = reactExports.useState("All");
  const { data: allSongs = [], isLoading: allLoading } = useAllSongs();
  const { data: filteredSongs = [], isLoading: filterLoading } = useFilterByGenre(activeGenre);
  const setQueue = usePlayerStore((s) => s.setQueue);
  const featured = allSongs.slice(0, 6);
  const displaySongs = activeGenre === "All" ? allSongs : filteredSongs;
  const isLoading = activeGenre !== "All" && filterLoading;
  const handlePlayAll = () => {
    if (allSongs.length > 0) setQueue(allSongs, 0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden rounded-2xl mx-6 mt-6 border border-border",
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/25 via-card to-background" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-30",
              style: {
                backgroundImage: "radial-gradient(circle at 15% 60%, oklch(0.62 0.22 140 / 0.35) 0%, transparent 55%), radial-gradient(circle at 85% 15%, oklch(0.7 0.16 60 / 0.25) 0%, transparent 50%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-8 py-12 md:py-14 flex flex-col md:flex-row items-start md:items-center gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-label text-primary/80", children: "Welcome to" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-hero font-display mt-1 text-foreground leading-none", children: "StreamTune" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground mt-3 max-w-sm leading-relaxed", children: "Discover, play, and collect the music you love — all in one beautiful place." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "flex gap-3 flex-wrap pt-1",
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.18 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: handlePlayAll,
                        className: "flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-elevated",
                        "data-ocid": "home.play_all_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 fill-current" }),
                          "Play All"
                        ]
                      }
                    ),
                    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/profile",
                        "data-ocid": "home.login_prompt_button",
                        className: "flex items-center gap-2 border border-border text-foreground px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-muted/60 transition-smooth",
                        children: "Sign in to save favorites"
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.92 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.6, delay: 0.22 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeroMosaic, { songs: allSongs })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 space-y-4", "data-ocid": "home.featured_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-5 h-5 text-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-h3 font-display", children: "Featured Tracks" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            className: "text-primary text-sm",
            onClick: handlePlayAll,
            "data-ocid": "home.featured.play_all_button",
            children: "Play all"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-3 overflow-x-auto pb-2",
          style: { scrollbarWidth: "none" },
          "data-ocid": "home.featured.list",
          children: allLoading ? Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SongCardSkeleton, {}) }, i)
          )) : featured.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SongCard,
            {
              song,
              queue: allSongs,
              variant: "grid",
              "data-ocid": `home.featured.item.${i + 1}`
            }
          ) }, song.id))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "px-6 space-y-4 py-6 bg-muted/20 rounded-2xl mx-6",
        "data-ocid": "home.genres_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-h3 font-display", children: "Browse by Genre" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-ocid": "home.genre.filter", children: GENRES.map((genre) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `home.genre.${genre.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`,
              onClick: () => setActiveGenre(genre),
              className: "transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: activeGenre === genre ? "default" : "outline",
                  className: activeGenre === genre ? "bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 px-4 py-1.5 text-sm font-medium" : "border-border text-muted-foreground cursor-pointer hover:bg-muted/60 hover:text-foreground px-4 py-1.5 text-sm font-medium",
                  children: genre
                }
              )
            },
            genre
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 space-y-4", "data-ocid": "home.releases_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-h3 font-display", children: activeGenre === "All" ? "New Releases" : activeGenre })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
          displaySongs.length,
          " ",
          displaySongs.length === 1 ? "song" : "songs"
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4", children: Array.from({ length: 12 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsx(SongCardSkeleton, {}, i)
      )) }) : displaySongs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 text-center",
          "data-ocid": "home.releases.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🎵" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No songs in this genre yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try a different genre or browse all songs" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "mt-4 text-primary text-sm hover:underline font-medium transition-smooth",
                onClick: () => setActiveGenre("All"),
                "data-ocid": "home.genre.all.tab",
                children: "Browse all songs"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4",
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          "data-ocid": "home.releases.list",
          children: displaySongs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            SongCard,
            {
              song,
              queue: displaySongs,
              variant: "grid",
              "data-ocid": `home.releases.item.${i + 1}`
            },
            song.id
          ))
        },
        activeGenre
      )
    ] }),
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        className: "mx-6 rounded-2xl bg-card border border-border p-8 text-center space-y-3",
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.4 },
        "data-ocid": "home.login_prompt.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl", children: "🔒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-h3 font-display", children: "Unlock the full experience" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed", children: "Sign in to save favorites, create playlists, and sync your library across devices." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/profile",
              "data-ocid": "home.login_prompt.sign_in_button",
              className: "inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-2.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-elevated mt-2",
              children: "Sign in with Internet Identity"
            }
          )
        ]
      }
    )
  ] });
}
export {
  HomePage
};
