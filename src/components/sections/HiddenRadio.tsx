"use client";

import React, { useRef } from "react";
import {
  ArrowUp,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { LOFI_STATIONS } from "@/components/radio/lofiStations";
import { useRadio } from "@/components/radio/RadioContext";
import { SkeletonImage } from "@/components/ui/SkeletonImage";

interface HiddenRadioProps {
  onExit?: () => void;
}

/**
 * Clean, distraction-free Radio Console connected to the persistent global RadioProvider.
 */
export const HiddenRadio: React.FC<HiddenRadioProps> = ({ onExit }) => {
  const volumeBarRef = useRef<HTMLDivElement>(null);
  const {
    stationIndex,
    isPlaying,
    isMuted,
    volume,
    togglePlay,
    selectStation,
    toggleMute,
    setVolume,
  } = useRadio();

  const updateVolumeFromPointer = (clientX: number) => {
    const bar = volumeBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    setVolume((clientX - rect.left) / rect.width);
  };

  const handleVolumePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateVolumeFromPointer(e.clientX);
  };

  const handleVolumePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    updateVolumeFromPointer(e.clientX);
  };

  const active = LOFI_STATIONS[stationIndex] ?? LOFI_STATIONS[0];
  const soundActive = isPlaying && !isMuted && volume > 0;
  const displayedVolume = isMuted ? 0 : Math.round(volume * 100);

  return (
    <section
      id="radio"
      aria-label="Radio Player"
      className="h-[100dvh] flex flex-col items-center justify-center px-5"
    >
      <div className="w-full max-w-[680px] mx-auto">
        <div className="rounded-3xl border border-border bg-background/80 backdrop-blur-xl p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Now Playing Split Header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 pb-6 border-b border-border">
            <div className="relative aspect-video sm:w-48 shrink-0 rounded-2xl border border-border bg-surface overflow-hidden">
              <SkeletonImage
                key={active.id}
                src={active.artwork}
                alt={active.title}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover transition-transform duration-500"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-editorial italic text-3xl text-foreground leading-tight truncate">
                    {active.title}
                  </h2>
                  <p className="text-sm text-foreground-secondary truncate mt-1">
                    {active.subtitle}
                  </p>
                </div>

                {onExit && (
                  <button
                    type="button"
                    onClick={onExit}
                    aria-label="Back to hero"
                    title="Back to top"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground-secondary hover:text-foreground hover:border-foreground/35 transition-colors"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Transport & Volume */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectStation(stationIndex - 1)}
                    aria-label="Previous station"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
                  >
                    <SkipBack className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause radio" : "Play radio"}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background hover:opacity-90 active:scale-[0.96] transition-all"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[0.5px]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => selectStation(stationIndex + 1)}
                    aria-label="Next station"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground-secondary hover:text-foreground hover:border-foreground/40 transition-colors"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5 flex-1 min-w-[130px] max-w-[180px]">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={soundActive ? "Mute radio" : "Unmute radio"}
                    className="text-foreground-secondary hover:text-foreground transition-colors shrink-0"
                  >
                    {soundActive ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </button>

                  <div
                    ref={volumeBarRef}
                    role="slider"
                    tabIndex={0}
                    aria-label="Radio volume"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={displayedVolume}
                    onPointerDown={handleVolumePointerDown}
                    onPointerMove={handleVolumePointerMove}
                    className="relative h-5 flex-1 flex items-center cursor-pointer touch-none"
                  >
                    <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full bg-foreground rounded-full transition-[width] duration-75"
                        style={{ width: `${displayedVolume}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Station Grid with Official Artwork Thumbnails */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-5">
            {LOFI_STATIONS.map((station, idx) => {
              const selected = idx === stationIndex;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => selectStation(idx)}
                  className={`flex items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                    selected
                      ? "bg-surface text-foreground border border-border"
                      : "text-foreground-secondary border border-transparent hover:text-foreground hover:bg-surface/50"
                  }`}
                >
                  <SkeletonImage
                    src={station.artwork}
                    alt={station.title}
                    wrapperClassName="h-10 w-14 shrink-0 rounded-lg overflow-hidden border border-border bg-surface"
                    className="h-full w-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-medium truncate">
                      {station.title}
                    </p>
                    <p className="text-[11.5px] opacity-70 truncate">
                      {station.subtitle}
                    </p>
                  </div>
                  {selected && soundActive && (
                    <span
                      className="inline-flex items-end gap-[2px] h-3 mr-1 text-foreground shrink-0"
                      aria-hidden="true"
                    >
                      <span className="w-[2px] h-3 rounded-full bg-current animate-[lofi-bar_0.85s_ease-in-out_infinite]" />
                      <span className="w-[2px] h-2 rounded-full bg-current animate-[lofi-bar_0.6s_ease-in-out_0.2s_infinite]" />
                      <span className="w-[2px] h-3 rounded-full bg-current animate-[lofi-bar_0.75s_ease-in-out_0.4s_infinite]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
