"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { invitationData } from "@/data/invitation";

export function ThesisInfo() {
  const { thesis } = invitationData;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 border-b border-[#debfbf] text-[#1b1c19] relative overflow-hidden"
    >
      {/* Decorative Grape Asset - Top Right */}
      <div className="absolute -top-6 -right-6 w-28 sm:w-36 pointer-events-none opacity-80 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain rotate-12"
        />
      </div>

      <div className="max-w-md mx-auto flex flex-col gap-4 relative z-10">

        {/* Card Frame with Hard Border */}
        <div className="border-2 border-[#1b1c19] p-6 bg-[#fbf9f4] shadow-[4px_4px_0px_0px_#1b1c19] relative">
          
          {/* Header Bar within Card */}
          <div className="flex justify-between items-center border-b border-[#1b1c19] pb-2 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8b1e2d] font-bold border border-[#8b1e2d] px-1.5 py-0.5">
              VER: 1.0
            </span>
            <span className="text-[10px] font-mono text-[#574142]">
              DOK: SKRIPSI_FINAL_V99.PDF
            </span>
          </div>

          {/* Massive Thesis Title Headline */}
          <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-[#1b1c19] uppercase leading-snug tracking-tight mb-4 text-center">
            [{thesis.title}]
          </h3>

          {/* Stamped Badge Accent */}
          <div className="text-center my-2">
            <span className="bg-[#6b0119] text-white text-[11px] font-bold px-3 py-1 uppercase tracking-wider inline-block -rotate-1 shadow">
              SIAP TEMPUR
            </span>
          </div>

          {/* Supervisors list */}
          <div className="mt-4 pt-4 border-t border-dashed border-[#debfbf] text-xs text-[#574142] flex flex-col gap-1">
            <p className="font-bold text-[#1b1c19] uppercase tracking-wider">Dosen Pembimbing:</p>
            {thesis.supervisors.map((supervisor, idx) => (
              <p key={idx} className="font-mono">• {supervisor}</p>
            ))}
          </div>

        </div>
      </div>
    </motion.section>
  );
}
