"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { LOFI_STATIONS } from "@/components/radio/lofiStations";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    el: HTMLElement | string,
    opts: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
}

export interface RadioControllerHandle {
  play: (stationIndex: number, volume01: number, muted: boolean) => void;
  pause: () => void;
  switchStation: (stationIndex: number, volume01: number, muted: boolean) => void;
  setVolume: (volume01: number, muted: boolean) => void;
  setMuted: (muted: boolean, volume01: number) => void;
}

interface YoutubeRadioBridgeProps {
  onPlayingChange?: (playing: boolean) => void;
}

let ytApiPromise: Promise<YTGlobal | null> | null = null;

function loadYoutubeIframeApi(): Promise<YTGlobal | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const win = window as unknown as {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  };
  if (win.YT?.Player) return Promise.resolve(win.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const timeout = window.setTimeout(() => resolve(null), 8000);
    const prevReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      prevReady?.();
      resolve(win.YT ?? null);
    };

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => {
        window.clearTimeout(timeout);
        resolve(null);
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export const YoutubeRadioBridge = forwardRef<
  RadioControllerHandle,
  YoutubeRadioBridgeProps
>(({ onPlayingChange }, ref) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const ytRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const loadedIndexRef = useRef(0);
  const pendingPlayRef = useRef<{
    index: number;
    volume01: number;
    muted: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;

    loadYoutubeIframeApi().then((YT) => {
      if (!active || !hostRef.current || !YT?.Player) return;

      try {
        ytRef.current = new YT.Player(hostRef.current, {
          height: 1,
          width: 1,
          videoId: LOFI_STATIONS[0].youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: () => {
              if (!active) return;
              ytReadyRef.current = true;
              loadedIndexRef.current = 0;

              const pending = pendingPlayRef.current;
              if (pending && ytRef.current) {
                const st = LOFI_STATIONS[pending.index] ?? LOFI_STATIONS[0];
                ytRef.current.setVolume(Math.round(pending.volume01 * 100));
                if (pending.muted || pending.volume01 === 0) {
                  ytRef.current.mute();
                } else {
                  ytRef.current.unMute();
                }
                if (pending.index !== loadedIndexRef.current) {
                  ytRef.current.loadVideoById(st.youtubeId);
                  loadedIndexRef.current = pending.index;
                }
                ytRef.current.playVideo();
                pendingPlayRef.current = null;
              }
            },
            onStateChange: (e) => {
              if (!active) return;
              if (e.data === 1) onPlayingChange?.(true);
              if (e.data === 2 || e.data === 0) onPlayingChange?.(false);
            },
            onError: () => {
              if (!active) return;
              pendingPlayRef.current = null;
              onPlayingChange?.(false);
            },
          },
        });
      } catch {
        onPlayingChange?.(false);
      }
    });

    return () => {
      active = false;
      try {
        ytRef.current?.destroy();
      } catch {
        // ignore
      }
      ytRef.current = null;
      ytReadyRef.current = false;
    };
  }, [onPlayingChange]);

  useImperativeHandle(ref, () => ({
    play: (stationIndex, volume01, muted) => {
      const station = LOFI_STATIONS[stationIndex] ?? LOFI_STATIONS[0];
      if (ytRef.current && ytReadyRef.current) {
        ytRef.current.setVolume(Math.round(volume01 * 100));
        if (muted || volume01 === 0) ytRef.current.mute();
        else ytRef.current.unMute();

        if (loadedIndexRef.current !== stationIndex) {
          ytRef.current.loadVideoById(station.youtubeId);
          loadedIndexRef.current = stationIndex;
        }
        ytRef.current.playVideo();
        onPlayingChange?.(true);
        return;
      }

      pendingPlayRef.current = { index: stationIndex, volume01, muted };
      onPlayingChange?.(true);
    },

    pause: () => {
      pendingPlayRef.current = null;
      if (ytRef.current && ytReadyRef.current) {
        ytRef.current.pauseVideo();
      }
      onPlayingChange?.(false);
    },

    switchStation: (stationIndex, volume01, muted) => {
      const station = LOFI_STATIONS[stationIndex] ?? LOFI_STATIONS[0];
      if (ytRef.current && ytReadyRef.current) {
        ytRef.current.setVolume(Math.round(volume01 * 100));
        if (muted || volume01 === 0) ytRef.current.mute();
        else ytRef.current.unMute();

        ytRef.current.loadVideoById(station.youtubeId);
        loadedIndexRef.current = stationIndex;
        ytRef.current.playVideo();
        onPlayingChange?.(true);
        return;
      }

      pendingPlayRef.current = { index: stationIndex, volume01, muted };
      onPlayingChange?.(true);
    },

    setVolume: (volume01, muted) => {
      if (ytRef.current && ytReadyRef.current) {
        ytRef.current.setVolume(Math.round(volume01 * 100));
        if (muted || volume01 === 0) ytRef.current.mute();
        else ytRef.current.unMute();
      }
    },

    setMuted: (muted, volume01) => {
      if (ytRef.current && ytReadyRef.current) {
        if (muted) ytRef.current.mute();
        else {
          ytRef.current.unMute();
          ytRef.current.setVolume(Math.round(volume01 * 100));
        }
      }
    },
  }));

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-0 right-0 h-px w-px overflow-hidden opacity-0 pointer-events-none"
    >
      <div ref={hostRef} />
    </div>
  );
});

YoutubeRadioBridge.displayName = "YoutubeRadioBridge";
