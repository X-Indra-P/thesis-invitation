"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { invitationData } from "@/data/invitation";

export function PersonalMessage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 border-b border-[#debfbf] text-[#1b1c19] relative bg-[#fbf9f4] overflow-hidden"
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

      <div className="max-w-md mx-auto flex flex-col gap-3 text-center relative z-10">

        <span className="text-xs font-bold uppercase tracking-widest text-[#8b1e2d]">
          PESAN DARI HATI
        </span>
        <div className="border border-dashed border-[#8b7171] p-6 bg-[#f5f3ee] relative">
          <p className="font-serif italic text-base text-[#1b1c19] leading-relaxed">
            "{invitationData.personalMessage}"
          </p>
          <p className="font-handwriting text-base text-[#8b1e2d] mt-3 rotate-1">
            - {invitationData.student.nickname}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
