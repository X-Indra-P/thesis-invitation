"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { ArrowRight } from "lucide-react";
import { invitationData } from "@/data/invitation";

interface OpeningProps {
  onOpen: () => void;
  guestName?: string;
}

export function Opening({ onOpen, guestName }: OpeningProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#fbf9f4] text-[#1b1c19] flex flex-col justify-center items-center p-4 sm:p-6"
    >
      {/* Visual Grape Asset - Top Left */}
      <div className="absolute top-2 left-2 sm:top-6 sm:left-6 w-28 sm:w-36 pointer-events-none opacity-80 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain -rotate-12"
        />
      </div>

      {/* Visual Grape Asset - Bottom Right */}
      <div className="absolute bottom-2 right-2 sm:bottom-6 sm:right-6 w-28 sm:w-36 pointer-events-none opacity-80 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain rotate-45"
        />
      </div>


      {/* Outer Editorial Container with Hard Double Border */}
      <div className="relative w-full max-w-md bg-[#fbf9f4] border-2 border-[#1b1c19] p-6 sm:p-8 my-auto shadow-[4px_4px_0px_0px_#1b1c19]">
        {/* Inner Dotted Boundary */}
        <div className="border border-dashed border-[#8b7171] p-6 sm:p-8 flex flex-col items-center text-center relative">
          
          {/* Stamped Badge / Tag */}
          <div className="mb-4">
            <span className="bg-[#6b0119] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 inline-block -rotate-1 shadow-sm">
              PENGUMUMAN PENTING
            </span>
            <p className="font-handwriting text-base text-[#8b1e2d] mt-1 -rotate-1">
              Iya, beneran kejadian akhirnya.
            </p>
          </div>

          {/* Subheader annotation */}
          <p className="text-xs uppercase tracking-widest text-[#574142] font-semibold mb-2">
            SINI LIHATIN GUE
          </p>

          {/* Massive Display Title */}
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b1c19] leading-tight tracking-tight uppercase border-b-2 border-[#6b0119] pb-3 mb-4">
            AKHIRNYA <br />
            NYAMPE JUGA
          </h1>

          {/* Subtitle / Theme */}
          <h2 className="font-serif text-lg sm:text-xl font-bold text-[#8b1e2d] uppercase tracking-wide mb-3">
            HARI PENGHAKIMAN
          </h2>

          {/* Editorial Intro Text */}
          <p className="text-sm text-[#574142] leading-relaxed mb-3">
            Setelah revisi berjilid-jilid... Cuma mau pamer dikit kalo gue udah sampe tahap ini.
          </p>

          {/* Handwritten Annotation overlay */}
          <p className="font-handwriting text-lg text-[#8b1e2d] -rotate-2 mb-4">
            Oknum yang bertanggung jawab
          </p>

          {/* Student Name */}
          <div className="border-t border-b border-[#debfbf] py-2 w-full mb-6">
            <h3 className="font-serif text-lg font-bold text-[#1b1c19] uppercase tracking-wider">
              [{guestName || invitationData.student.name}]
            </h3>
          </div>

          {/* Handwritten revision note */}
          <p className="font-handwriting text-base text-[#8b1e2d] rotate-1 mb-4">
            Setelah kira-kira 927x revisi (capek bgt)
          </p>

          {/* Primary Action Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpen}
            className="w-full bg-[#6b0119] text-white py-3.5 px-6 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#8b1e2d] transition-colors border border-[#1b1c19] shadow-[2px_2px_0px_0px_#1b1c19] cursor-pointer"
          >
            <span>GAS BUKA UNDANGAN</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          {/* Under button joke */}
          <p className="font-handwriting text-sm text-[#574142] mt-3">
            SERIUSAN, KLIK AJA.
          </p>

        </div>
      </div>
    </motion.div>
  );
}
