"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { invitationData } from "@/data/invitation";
import { calculateTimeLeft } from "@/lib/utils";

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft(invitationData.event.dateTimeIso));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(invitationData.event.dateTimeIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);


  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 bg-[#6b0119] text-white relative overflow-hidden border-b border-[#1b1c19]"
    >
      {/* Background Vine Silhouette */}
      <div className="absolute -bottom-4 -left-4 w-32 h-32 opacity-20 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#ffffff" strokeWidth="1.5">
          <path d="M10,90 Q30,50 15,10 M15,70 Q40,65 60,80" />
          <circle cx="60" cy="80" r="3" fill="#ffffff" />
          <circle cx="65" cy="85" r="2.5" fill="#ffffff" />
        </svg>
      </div>

      <div className="max-w-md mx-auto text-center flex flex-col items-center gap-6 relative z-10">
        
        {/* Header Icon & Title */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center mb-1">
            <Clock className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-serif text-lg font-bold tracking-widest uppercase text-red-100">
            WAKTUNYA MAKIN MEPET.
          </h3>
        </div>

        {/* Big Numbers Grid */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 font-serif">
          {/* Days */}
          <div className="flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
              {String(timeLeft.days).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-200 mt-2">
              HARI
            </span>
          </div>

          <span className="text-3xl font-bold text-red-300 -mt-4">:</span>

          {/* Hours */}
          <div className="flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-200 mt-2">
              JAM
            </span>
          </div>

          <span className="text-3xl font-bold text-red-300 -mt-4">:</span>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-200 mt-2">
              MENIT
            </span>
          </div>
        </div>

        {/* Handwritten Tag underneath */}
        <div className="bg-white text-[#6b0119] px-3 py-1 text-xs font-bold font-handwriting -rotate-1 shadow">
          Gak kerasa tinggal sebentar lagi!
        </div>

      </div>
    </motion.section>
  );
}
