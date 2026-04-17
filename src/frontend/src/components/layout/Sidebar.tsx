import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Library, Music2, Plus, Search } from "lucide-react";
import { useMyPlaylists } from "../../hooks/useBackend";

const navItems = [
  { to: "/", label: "Home", icon: Home, ocid: "nav.home_link" },
  { to: "/search", label: "Search", icon: Search, ocid: "nav.search_link" },
  {
    to: "/library",
    label: "Your Library",
    icon: Library,
    ocid: "nav.library_link",
  },
];

export function Sidebar() {
  const { data: playlists = [] } = useMyPlaylists();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <aside className="hidden md:flex flex-col w-[260px] shrink-0 bg-sidebar border-r border-sidebar-border h-full">
      {/* Logo */}
      <div className="px-6 py-5 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Music2 className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-display font-bold text-lg text-foreground tracking-tight">
          StreamTune
        </span>
      </div>

      {/* Main Nav */}
      <nav className="px-3 space-y-1" aria-label="Main navigation">
        {navItems.map(({ to, label, icon: Icon, ocid }) => {
          const isActive =
            to === "/" ? currentPath === "/" : currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-smooth",
                isActive
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="mx-3 my-4 h-px bg-sidebar-border" />

      {/* Playlists */}
      <div className="px-6 mb-3 flex items-center justify-between">
        <span className="text-label text-muted-foreground text-xs">
          Playlists
        </span>
        <button
          type="button"
          data-ocid="sidebar.create_playlist_button"
          className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
          aria-label="Create playlist"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-0.5 pb-4">
          {playlists.map((playlist, i) => (
            <Link
              key={playlist.id}
              to="/playlist/$id"
              params={{ id: playlist.id }}
              data-ocid={`sidebar.playlist.${i + 1}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-smooth group",
                currentPath === `/playlist/${playlist.id}`
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-smooth">
                <Music2 className="w-3.5 h-3.5" />
              </div>
              <span className="truncate min-w-0 font-medium">
                {playlist.name}
              </span>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
