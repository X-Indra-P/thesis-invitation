"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { invitationData } from "@/data/invitation";

export function StudentProfile() {
  const { student } = invitationData;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 border-b border-[#debfbf] bg-[#f5f3ee] text-[#1b1c19] relative overflow-hidden"
    >
      {/* Decorative Grape Asset - Bottom Left */}
      <div className="absolute -bottom-6 -left-6 w-28 sm:w-36 pointer-events-none opacity-75 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain -rotate-45"
        />
      </div>

      <div className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-6 relative z-10">

        {/* Photo Container with Offset Framing (Brutalist-Light) */}
        <div className="relative group">
          {/* Shadow Box */}
          <div className="absolute inset-0 bg-[#8b1e2d] translate-x-2 translate-y-2 border border-[#1b1c19]" />
          
          {/* Main Photo Card */}
          <div className="relative w-44 h-56 bg-gray-200 border-2 border-[#1b1c19] overflow-hidden flex items-center justify-center grayscale contrast-125">
            {/* Grayscale Student Silhouette / Placeholder */}
            <div className="w-full h-full bg-[#30312e] text-[#f2f1ec] flex flex-col items-center justify-center p-4 text-center">
              <span className="font-serif text-5xl font-extrabold text-[#debfbf]">
                {student.nickname[0]}
              </span>
              <span className="text-[10px] font-mono tracking-widest mt-2 uppercase text-[#debfbf]">
                [FOTO MAHASISWA]
              </span>
            </div>
          </div>

          {/* Handwritten Annotation over Photo */}
          <div className="absolute -top-3 -right-4 bg-[#6b0119] text-white text-[10px] font-bold px-2 py-0.5 shadow rotate-3 border border-[#1b1c19]">
            SIAP_TEMPUM_2026
          </div>
        </div>

        {/* Student Information Details */}
        <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left gap-1">
          {/* Handwritten pointer */}
          <p className="font-handwriting text-base text-[#8b1e2d] -rotate-1">
            ↗ Oknum yang bertanggung jawab
          </p>

          {/* Large Student Name */}
          <h3 className="font-serif text-2xl font-extrabold text-[#1b1c19] uppercase tracking-tight leading-tight">
            [{student.name}]
          </h3>

          {/* Program & Faculty */}
          <p className="text-xs uppercase font-bold tracking-wider text-[#8b1e2d] mt-1">
            {student.program} — {student.faculty}
          </p>
          <p className="text-xs text-[#574142] font-mono">NIM. {student.nim}</p>
          <p className="text-xs text-[#574142] font-semibold mt-0.5">{student.university}</p>
        </div>
      </div>
    </motion.section>
  );
}
