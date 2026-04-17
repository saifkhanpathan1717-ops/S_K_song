import { cn } from "@/lib/utils";
import { Heart, Pause, Play } from "lucide-react";
import { usePlayerStore } from "../../store/playerStore";
import type { Song } from "../../types/music";

interface SongCardProps {
  song: Song;
  index?: number;
  queue?: Song[];
  isFavorite?: boolean;
  onFavorite?: (songId: string) => void;
  variant?: "grid" | "row";
  "data-ocid"?: string;
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function SongCard({
  song,
  index,
  queue,
  isFavorite = false,
  onFavorite,
  variant = "grid",
  "data-ocid": dataOcid,
}: SongCardProps) {
  const { currentTrack, isPlaying, setTrack, setQueue, toggle } =
    usePlayerStore();
  const isActive = currentTrack?.id === song.id;
  const isCurrentlyPlaying = isActive && isPlaying;

  const handlePlay = () => {
    if (isActive) {
      toggle();
    } else if (queue && queue.length > 0) {
      const idx = queue.findIndex((s) => s.id === song.id);
      setQueue(queue, idx >= 0 ? idx : 0);
    } else {
      setTrack(song);
    }
  };

  if (variant === "row") {
    return (
      <button
        type="button"
        data-ocid={dataOcid}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2 rounded-lg group transition-smooth cursor-pointer text-left",
          isActive ? "bg-primary/10" : "hover:bg-muted/60",
        )}
        onClick={handlePlay}
        aria-label={`Play ${song.title}`}
      >
        {/* Index or Play indicator */}
        <div className="w-8 h-8 flex items-center justify-center shrink-0">
          {isCurrentlyPlaying ? (
            <div className="flex gap-0.5 items-end h-4">
              <div
                className="w-0.5 bg-primary rounded-full"
                style={{
                  height: "60%",
                  animation: "equalizer 0.6s ease-in-out infinite 0ms",
                }}
              />
              <div
                className="w-0.5 bg-primary rounded-full"
                style={{
                  height: "100%",
                  animation: "equalizer 0.6s ease-in-out infinite 200ms",
                }}
              />
              <div
                className="w-0.5 bg-primary rounded-full"
                style={{
                  height: "40%",
                  animation: "equalizer 0.6s ease-in-out infinite 400ms",
                }}
              />
            </div>
          ) : (
            <>
              <span
                className={cn(
                  "text-sm text-muted-foreground group-hover:hidden",
                  isActive && "text-primary",
                )}
              >
                {index ?? ""}
              </span>
              <Play className="w-4 h-4 text-foreground hidden group-hover:block fill-current" />
            </>
          )}
        </div>

        {/* Cover */}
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

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "text-sm font-semibold truncate",
              isActive ? "text-primary" : "text-foreground",
            )}
          >
            {song.title}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {song.artist}
          </p>
        </div>

        {/* Genre */}
        <span className="text-xs text-muted-foreground hidden md:block shrink-0">
          {song.genre}
        </span>

        {/* Favorite */}
        {onFavorite && (
          <button
            type="button"
            data-ocid={dataOcid ? `${dataOcid}.favorite_button` : undefined}
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(song.id);
            }}
            className="p-1 transition-smooth shrink-0 opacity-0 group-hover:opacity-100"
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <Heart
              className={cn(
                "w-4 h-4",
                isFavorite
                  ? "fill-primary text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            />
          </button>
        )}

        {/* Duration */}
        <span className="text-xs text-muted-foreground tabular-nums shrink-0 w-10 text-right">
          {formatDuration(song.duration)}
        </span>
      </button>
    );
  }

  // Grid variant
  return (
    <button
      type="button"
      data-ocid={dataOcid}
      className={cn(
        "group relative bg-card rounded-xl overflow-hidden transition-smooth cursor-pointer text-left w-full",
        "hover:bg-muted/80 hover:shadow-elevated",
        isActive && "ring-1 ring-primary/50",
      )}
      onClick={handlePlay}
      aria-label={`Play ${song.title}`}
    >
      {/* Cover */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {/* Overlay play button */}
        <div
          className={cn(
            "absolute inset-0 bg-background/40 flex items-center justify-center transition-smooth",
            isCurrentlyPlaying
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100",
          )}
        >
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-elevated">
            {isCurrentlyPlaying ? (
              <Pause className="w-4 h-4 text-primary-foreground fill-current" />
            ) : (
              <Play className="w-4 h-4 text-primary-foreground fill-current ml-0.5" />
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p
          className={cn(
            "text-sm font-semibold truncate",
            isActive ? "text-primary" : "text-foreground",
          )}
        >
          {song.title}
        </p>
        <div className="flex items-center justify-between mt-0.5">
          <p className="text-xs text-muted-foreground truncate flex-1">
            {song.artist}
          </p>
          <span className="text-xs text-muted-foreground tabular-nums shrink-0 ml-2">
            {formatDuration(song.duration)}
          </span>
        </div>
      </div>
    </button>
  );
}
