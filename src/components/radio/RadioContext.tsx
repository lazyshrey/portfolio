"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { LOFI_STATIONS } from "@/components/radio/lofiStations";
import {
  RadioControllerHandle,
  YoutubeRadioBridge,
} from "@/components/radio/YoutubeRadioBridge";

export type HomeViewMode = "hero" | "radio";

const RADIO_DISCOVERED_STORAGE_KEY = "portfolio_radio_easter_egg_discovered";

interface RadioContextValue {
  stationIndex: number;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasDiscovered: boolean;
  homeMode: HomeViewMode;
  setHomeMode: (mode: HomeViewMode) => void;
  openRadioPage: () => void;
  togglePlay: () => void;
  selectStation: (idx: number) => void;
  toggleMute: () => void;
  setVolume: (ratio: number) => void;
}

const RadioContext = createContext<RadioContextValue | null>(null);

/**
 * Persistent app-wide radio provider mounted in Providers so playback
 * continues seamlessly across all pages and unlocks the navbar Radio Easter egg button.
 */
export const RadioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const playerRef = useRef<RadioControllerHandle>(null);
  const router = useRouter();
  const pathname = usePathname();

  const [stationIndex, setStationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [hasDiscovered, setHasDiscovered] = useState(false);
  const [homeMode, setHomeModeState] = useState<HomeViewMode>("hero");
  const discoveryToastShownRef = useRef(false);

  const markDiscovered = useCallback(() => {
    setHasDiscovered(true);
    try {
      window.localStorage.setItem(RADIO_DISCOVERED_STORAGE_KEY, "true");
    } catch {
      // ignore storage quota / privacy mode errors
    }
    if (discoveryToastShownRef.current) return;
    discoveryToastShownRef.current = true;
    toast("You have discovered an Easter egg", {
      description: "Enjoy Chillhop Radio & live lo-fi streams while browsing.",
    });
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(RADIO_DISCOVERED_STORAGE_KEY) === "true") {
        discoveryToastShownRef.current = true;
        setHasDiscovered(true);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      if (discoveryToastShownRef.current) return;
      toast("Psst — there's a hidden radio", {
        description:
          "Click the duck profile icon in the hero section to open the live lo-fi radio.",
      });
    }, 20000);

    return () => window.clearTimeout(timer);
  }, []);

  const setHomeMode = useCallback(
    (mode: HomeViewMode) => {
      setHomeModeState(mode);
      if (mode === "radio") {
        markDiscovered();
      }
    },
    [markDiscovered]
  );

  const handlePlayingChange = useCallback(
    (playing: boolean) => {
      setIsPlaying(playing);
      if (playing) {
        markDiscovered();
      }
    },
    [markDiscovered]
  );

  const openRadioPage = useCallback(() => {
    setHomeMode("radio");
    if (pathname !== "/") {
      router.push("/");
    }
  }, [pathname, router, setHomeMode]);

  const togglePlay = useCallback(() => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pause();
    } else {
      setIsMuted(false);
      markDiscovered();
      playerRef.current.play(stationIndex, volume, false);
    }
  }, [isPlaying, markDiscovered, stationIndex, volume]);

  const selectStation = useCallback(
    (idx: number) => {
      const normalized =
        ((idx % LOFI_STATIONS.length) + LOFI_STATIONS.length) %
        LOFI_STATIONS.length;
      setStationIndex(normalized);
      setIsMuted(false);
      markDiscovered();
      playerRef.current?.switchStation(normalized, volume, false);
    },
    [markDiscovered, volume]
  );

  const toggleMute = useCallback(() => {
    if (!playerRef.current) return;
    if (!isPlaying) {
      setIsMuted(false);
      markDiscovered();
      playerRef.current.play(stationIndex, volume, false);
      return;
    }
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    playerRef.current.setMuted(nextMuted, volume);
  }, [isPlaying, isMuted, markDiscovered, stationIndex, volume]);

  const setVolume = useCallback((ratio: number) => {
    const clamped = Math.min(1, Math.max(0, ratio));
    setVolumeState(clamped);
    const nextMuted = clamped === 0;
    setIsMuted(nextMuted);
    playerRef.current?.setVolume(clamped, nextMuted);
  }, []);

  const value = useMemo(
    () => ({
      stationIndex,
      isPlaying,
      isMuted,
      volume,
      hasDiscovered,
      homeMode,
      setHomeMode,
      openRadioPage,
      togglePlay,
      selectStation,
      toggleMute,
      setVolume,
    }),
    [
      stationIndex,
      isPlaying,
      isMuted,
      volume,
      hasDiscovered,
      homeMode,
      setHomeMode,
      openRadioPage,
      togglePlay,
      selectStation,
      toggleMute,
      setVolume,
    ]
  );

  return (
    <RadioContext.Provider value={value}>
      <YoutubeRadioBridge
        ref={playerRef}
        onPlayingChange={handlePlayingChange}
      />
      {children}
    </RadioContext.Provider>
  );
};

export function useRadio() {
  const ctx = useContext(RadioContext);
  if (!ctx) {
    throw new Error("useRadio must be used inside RadioProvider");
  }
  return ctx;
}
