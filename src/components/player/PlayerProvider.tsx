"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { STREAM_URL } from "@/lib/config";

export type PlayerStatus = "idle" | "loading" | "playing" | "error";

interface PlayerState {
  status: PlayerStatus;
  volume: number;
  muted: boolean;
  toggle: () => void;
  setVolume: (v: number) => void;
  setMuted: (m: boolean | ((m: boolean) => boolean)) => void;
}

const PlayerContext = createContext<PlayerState | null>(null);

/** Player state shared by the player bar and any "Listen" button on the site. */
export function usePlayer(): PlayerState {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

/**
 * Owns the single <audio> element. Mounted in the root layout so playback
 * survives page navigation. OWNER: Claude.
 */
export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === "playing" || status === "loading") {
      audio.pause();
      setStatus("idle");
      return;
    }
    setStatus("loading");
    // Reload so a live stream resumes at the live edge, not where it was paused.
    audio.src = STREAM_URL;
    try {
      await audio.play();
    } catch {
      setStatus("error");
    }
  }, [status]);

  return (
    <PlayerContext.Provider value={{ status, volume, muted, toggle, setVolume, setMuted }}>
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => setStatus("playing")}
        onWaiting={() => setStatus((s) => (s === "playing" ? "loading" : s))}
        onError={() => setStatus((s) => (s === "idle" ? s : "error"))}
      />
      {children}
    </PlayerContext.Provider>
  );
}
