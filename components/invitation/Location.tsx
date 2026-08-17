"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { invitationData } from "@/data/invitation";

export function Location() {
  const { event } = invitationData;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 px-6 border-b border-[#debfbf] text-[#1b1c19] relative overflow-hidden"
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

      <div className="max-w-md mx-auto flex flex-col gap-4 relative z-10">

        
        {/* Section Tag */}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#8b1e2d]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#8b1e2d]">
            TKP SIDANG
          </span>
        </div>

        {/* Card Box */}
        <div className="border-2 border-[#1b1c19] p-6 bg-[#f5f3ee] shadow-[4px_4px_0px_0px_#1b1c19] flex flex-col gap-3">
          <h3 className="font-serif text-xl font-extrabold text-[#1b1c19] uppercase tracking-tight">
            {event.locationName}
          </h3>

          <p className="text-sm font-semibold text-[#8b1e2d]">
            {event.room}
          </p>

          <p className="text-xs text-[#574142] font-sans leading-relaxed">
            {event.address}
          </p>

          {/* Maps CTA Button */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 bg-[#1b1c19] text-white py-3 px-5 text-xs font-bold uppercase tracking-wider border border-[#1b1c19] hover:bg-[#8b1e2d] transition-colors"
          >
            <span>PETUNJUK JALAN (GOOGLE MAPS)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </div>

      </div>
    </motion.section>
  );
}
