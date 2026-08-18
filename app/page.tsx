"use client";

import { useState, useRef } from "react";
import { Opening } from "@/components/invitation/Opening";
import { Greeting } from "@/components/invitation/Greeting";
import { StudentProfile } from "@/components/invitation/StudentProfile";
import { ThesisInfo } from "@/components/invitation/ThesisInfo";
import { EventDetails } from "@/components/invitation/EventDetails";
import { Countdown } from "@/components/invitation/Countdown";
import { Location } from "@/components/invitation/Location";
import { PersonalMessage } from "@/components/invitation/PersonalMessage";
import { Closing } from "@/components/invitation/Closing";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";
import { invitationData } from "@/data/invitation";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    // Play audio after user interaction
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio autoplay fallback:", err));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Audio play error:", err));
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-200 selection:text-red-900">
      {/* Hidden audio element */}
      <audio ref={audioRef} src={invitationData.audioUrl} loop preload="auto" />

      {/* Opening Overlay */}
      {!isOpen && <Opening onOpen={handleOpenInvitation} />}

      {/* Main Single Page Invitation Flow */}
      {isOpen && (
        <div className="max-w-md mx-auto min-h-screen flex flex-col shadow-xl bg-white relative">
          <Greeting />
          <StudentProfile />
          <ThesisInfo />
          <EventDetails />
          <Countdown />
          <Location />
          <PersonalMessage />
          <Closing />

          {/* Floating Music Control */}
          <MusicPlayer isPlaying={isPlaying} onToggle={toggleMusic} />
        </div>
      )}

    </main>
  );
}
