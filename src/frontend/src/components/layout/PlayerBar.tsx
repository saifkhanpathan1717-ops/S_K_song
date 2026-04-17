import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { usePlayerStore } from "../../store/playerStore";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function PlayerBar() {
  const currentTrack = usePlayerStore((s) => s.currentTrack);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const volume = usePlayerStore((s) => s.volume);
  const currentTime = usePlayerStore((s) => s.currentTime);
  const duration = usePlayerStore((s) => s.duration);
  const toggle = usePlayerStore((s) => s.toggle);
  const nextTrack = usePlayerStore((s) => s.nextTrack);
  const prevTrack = usePlayerStore((s) => s.prevTrack);
  const seek = usePlayerStore((s) => s.seek);
  const setVolume = usePlayerStore((s) => s.setVolume);
  const setCurrentTime = usePlayerStore((s) => s.setCurrentTime);
  const setDuration = usePlayerStore((s) => s.setDuration);
  const isShuffle = usePlayerStore((s) => s.isShuffle);
  const toggleShuffle = usePlayerStore((s) => s.toggleShuffle);

  const audioRef = useRef<HTMLAudioElement>(null);
  const prevVolRef = useRef(volume);

  // Apply initial volume on mount using ref to avoid stale dep warning
  const initialVolume = prevVolRef.current;
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.max(0, Math.min(1, initialVolume));
    audioRef.current.muted = initialVolume === 0;
  }, [initialVolume]);

  // Sync play/pause state
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Sync track src on track change
  const trackId = currentTrack?.id ?? null;
  const trackAudioUrl = currentTrack?.audioUrl ?? "";
  useEffect(() => {
    if (!audioRef.current || !trackId) return;
    audioRef.current.src = trackAudioUrl;
    audioRef.current.load();
    audioRef.current.play().catch(() => {});
  }, [trackId, trackAudioUrl]);

  // Sync volume to audio element whenever volume state changes
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.max(0, Math.min(1, volume));
    audioRef.current.muted = volume === 0;
  }, [volume]);

  // Simulated time progress (no real audio src available)
  const handleTick = useCallback(() => {
    if (!currentTrack) return;
    const store = usePlayerStore.getState();
    if (!store.isPlaying) return;
    const next = store.currentTime + 1;
    if (next >= currentTrack.duration) {
      nextTrack();
    } else {
      setCurrentTime(next);
    }
  }, [currentTrack, nextTrack, setCurrentTime]);

  useEffect(() => {
    if (!isPlaying || !currentTrack) return;
    const interval = setInterval(handleTick, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, handleTick]);

  useEffect(() => {
    if (currentTrack) setDuration(currentTrack.duration);
  }, [currentTrack, setDuration]);

  const handleSeek = (vals: number[]) => {
    const t = vals[0] ?? 0;
    seek(t);
    if (audioRef.current) audioRef.current.currentTime = t;
  };

  const handleVolumeChange = (vals: number[]) => {
    const v = vals[0] ?? 0;
    setVolume(v);
    if (v > 0) prevVolRef.current = v;
  };

  const toggleMute = () => {
    if (volume > 0) {
      prevVolRef.current = volume;
      setVolume(0);
    } else {
      setVolume(prevVolRef.current || 0.8);
    }
  };

  const trackDuration = currentTrack?.duration ?? duration ?? 0;

  return (
    <>
      {/* biome-ignore lint/a11y/useMediaCaption: music player audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={nextTrack}
      />
      <footer
        data-ocid="player.bar"
        className="h-20 shrink-0 bg-card border-t border-border flex items-center px-4 gap-4 shadow-elevated z-50"
      >
        {/* Left: Track Info */}
        <div className="flex items-center gap-3 w-[240px] min-w-0">
          {currentTrack ? (
            <>
              <div className="w-10 h-10 rounded-md overflow-hidden shrink-0 bg-muted">
                <img
                  src={currentTrack.coverUrl}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {currentTrack.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentTrack.artist}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-muted shrink-0" />
              <p className="text-sm text-muted-foreground">No track selected</p>
            </div>
          )}
        </div>

        {/* Center: Controls + Progress */}
        <div className="flex-1 flex flex-col items-center gap-1.5 max-w-[480px] mx-auto">
          <div className="flex items-center gap-4">
            <button
              type="button"
              data-ocid="player.shuffle_button"
              onClick={toggleShuffle}
              className={cn(
                "transition-smooth p-1 hidden sm:block",
                isShuffle
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label={isShuffle ? "Disable shuffle" : "Enable shuffle"}
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-ocid="player.prev_button"
              onClick={prevTrack}
              className="text-foreground hover:text-primary transition-smooth p-1"
              aria-label="Previous track"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-ocid="player.play_pause_button"
              onClick={toggle}
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center transition-smooth",
                "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle",
              )}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            <button
              type="button"
              data-ocid="player.next_button"
              onClick={nextTrack}
              className="text-foreground hover:text-primary transition-smooth p-1"
              aria-label="Next track"
            >
              <SkipForward className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-ocid="player.repeat_button"
              className="text-muted-foreground hover:text-foreground transition-smooth p-1 hidden sm:block"
              aria-label="Repeat"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-muted-foreground tabular-nums w-8 text-right shrink-0">
              {formatTime(currentTime)}
            </span>
            <div data-ocid="player.progress_bar" className="flex-1 relative">
              <Slider
                min={0}
                max={trackDuration || 100}
                step={1}
                value={[currentTime]}
                onValueChange={handleSeek}
                disabled={!currentTrack}
                className="w-full [&_[data-slot=slider-track]]:bg-muted [&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:bg-primary [&_[data-slot=slider-thumb]]:border-primary [&_[data-slot=slider-thumb]]:shadow-none"
                aria-label="Seek"
              />
            </div>
            <span className="text-xs text-muted-foreground tabular-nums w-8 shrink-0">
              -{formatTime(Math.max(0, trackDuration - currentTime))}
            </span>
          </div>
        </div>

        {/* Right: Volume */}
        <div className="flex items-center gap-2 w-[160px] justify-end">
          <button
            type="button"
            data-ocid="player.mute_button"
            onClick={toggleMute}
            className="text-muted-foreground hover:text-foreground transition-smooth p-1 shrink-0"
            aria-label={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <div data-ocid="player.volume_slider" className="w-24">
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={[volume]}
              onValueChange={handleVolumeChange}
              className="[&_[data-slot=slider-track]]:bg-muted [&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:bg-primary [&_[data-slot=slider-thumb]]:border-primary [&_[data-slot=slider-thumb]]:shadow-none"
              aria-label="Volume"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
