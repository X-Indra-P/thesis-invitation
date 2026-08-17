"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
      className="fixed bottom-6 right-6 z-40 p-3 bg-[#6b0119] text-white border-2 border-[#1b1c19] shadow-[3px_3px_0px_0px_#1b1c19] hover:bg-[#8b1e2d] transition-all flex items-center justify-center cursor-pointer"
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 animate-pulse text-white" />
      ) : (
        <VolumeX className="w-5 h-5 text-white/80" />
      )}
    </button>
  );
}
