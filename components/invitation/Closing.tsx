"use client";

import React from "react";
import Image from "next/image";
import { invitationData } from "@/data/invitation";

export function Closing() {
  return (
    <footer className="py-14 px-6 bg-[#1b1c19] text-white text-center flex flex-col items-center gap-4 relative overflow-hidden">
      {/* Decorative Grape Asset - Bottom Right */}
      <div className="absolute -bottom-6 -right-6 w-28 sm:w-36 pointer-events-none opacity-40 z-0">
        <Image
          src="/assetanggur.png"
          alt="Grape illustration"
          width={150}
          height={150}
          className="object-contain rotate-45 invert brightness-200"
        />
      </div>

      <div className="max-w-md mx-auto flex flex-col items-center gap-3 relative z-10">

        <span className="text-[10px] font-mono uppercase tracking-widest text-[#debfbf]">
          AKHIR DARI UNDANGAN
        </span>
        <h3 className="font-serif text-2xl font-extrabold text-[#fbf9f4] uppercase tracking-tight">
          SAMPAI JUMPA DI TKP!
        </h3>
        <p className="text-xs text-[#debfbf] max-w-xs leading-relaxed font-sans">
          Terima kasih atas doa, dukungan, dan kesabaran menghadapi curhatan skripsi ini.
        </p>

        <div className="w-12 h-0.5 bg-[#8b1e2d] my-2" />

        <p className="text-[11px] font-mono text-gray-400">
          © {new Date().getFullYear()} {invitationData.student.name} — ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
