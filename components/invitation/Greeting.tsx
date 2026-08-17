"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { invitationData } from "@/data/invitation";

export function Greeting() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative py-12 px-6 border-b border-[#debfbf] text-[#1b1c19] overflow-hidden"
    >
      {/* Decorative Grape Asset - Top Right */}
      <div className="absolute -top-4 -right-6 w-28 sm:w-36 pointer-events-none opacity-80 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain rotate-12"
        />
      </div>


      <div className="max-w-md mx-auto relative flex flex-col gap-4">
        {/* Handwritten top annotation */}
        <p className="font-handwriting text-base text-[#8b1e2d] -rotate-1 self-start">
          *Tolong hadir ya kawan-kawan
        </p>

        {/* Big Editorial Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#6b0119] leading-tight tracking-tight uppercase">
          AKHIRNYA NYAMPE JUGA DI TITIK INI.
        </h2>

        {/* Main Body Paragraph */}
        <p className="text-sm sm:text-base text-[#574142] leading-relaxed font-sans mt-1">
          {invitationData.personalMessage ||
            "Dengan rasa lega dan sedikit darah-keringat di dalamnya, gue mengundang lo semua buat hadir di perjuangan terakhir gue di kampus."}
        </p>

        {/* Handwritten bottom annotation with coffee icon hint */}
        <div className="mt-2 flex items-center gap-2 self-end text-right">
          <span className="text-xs text-[#8b1e2d]">☕</span>
          <p className="font-handwriting text-sm text-[#8b1e2d] rotate-1">
            ditunggu traktiran kopi paska lulus
          </p>
        </div>
      </div>
    </motion.section>
  );
}
