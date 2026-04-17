import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Home, Library, Search } from "lucide-react";
import { PlayerBar } from "./PlayerBar";
import { Sidebar } from "./Sidebar";

const mobileNavItems = [
  { to: "/", label: "Home", icon: Home, ocid: "mobile_nav.home_link" },
  {
    to: "/search",
    label: "Search",
    icon: Search,
    ocid: "mobile_nav.search_link",
  },
  {
    to: "/library",
    label: "Library",
    icon: Library,
    ocid: "mobile_nav.library_link",
  },
];

export function Layout() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Main area: sidebar + content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* Content */}
        <ScrollArea className="flex-1 overflow-hidden">
          <main className="min-h-full">
            <Outlet />
          </main>
        </ScrollArea>
      </div>

      {/* Player bar */}
      <PlayerBar />

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden flex items-center justify-around bg-card border-t border-border px-4 py-2 z-40"
        aria-label="Mobile navigation"
      >
        {mobileNavItems.map(({ to, label, icon: Icon, ocid }) => {
          const isActive =
            to === "/" ? currentPath === "/" : currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-smooth",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
