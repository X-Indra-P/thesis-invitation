"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { invitationData } from "@/data/invitation";

export function EventDetails() {
  const { event } = invitationData;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 border-b border-[#debfbf] text-[#1b1c19] relative overflow-hidden"
    >
      {/* Decorative Grape Asset - Top Left Margin */}
      <div className="absolute -top-4 -left-6 w-28 sm:w-36 pointer-events-none opacity-80 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain -rotate-12"
        />
      </div>

      {/* Decorative Grape Asset - Bottom Right Margin */}
      <div className="absolute -bottom-6 -right-6 w-28 sm:w-36 pointer-events-none opacity-70 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain rotate-45"
        />
      </div>

      <div className="max-w-md mx-auto relative flex flex-col gap-6 z-10">
        {/* Giant Number Accent in background */}
        <div className="absolute right-0 top-0 font-serif text-8xl font-black text-[#debfbf]/30 select-none pointer-events-none -z-0">
          01
        </div>

        {/* Top Annotation */}
        <div className="self-start">
          <p className="font-handwriting text-base text-[#8b1e2d] -rotate-1">
            mark the date! ↴
          </p>
          <span className="text-xs font-bold uppercase tracking-widest text-[#6b0119] border-b-2 border-[#6b0119] pb-0.5">
            PERTANDINGAN TERAKHIR
          </span>
        </div>

        {/* Date Display */}
        <div className="flex items-baseline gap-3 relative z-10">
          <span className="font-serif text-6xl font-black text-[#6b0119] leading-none">
            20
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold uppercase text-[#6b0119] tracking-wider">
              AGUSTUS
            </span>
            <span className="font-serif text-lg font-bold text-[#1b1c19]">
              2026
            </span>
          </div>
        </div>

        {/* Time & Note Block */}
        <div className="border-t border-[#1b1c19] pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 relative z-10">
          <div>
            <p className="font-mono text-base font-bold text-[#1b1c19] uppercase">
              10:00 WITA
            </p>
            <p className="text-xs text-[#574142]">Tepat waktu ya, jangan ngaret.</p>
          </div>

          <div className="bg-[#f5f3ee] border border-[#1b1c19] p-2 text-[11px] font-handwriting text-[#8b1e2d] rotate-1">
            Doain dosen pembimbingnya gak keliru jadwal.
          </div>
        </div>
      </div>
    </motion.section>
  );
}

