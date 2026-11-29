"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { RubikHeroImage } from "@/components/RubikHeroImage";

interface HeroSectionProps {
  onWatchIntro?: () => void;
  onExploreCourses?: () => void;
}

export function HeroSection({
  onWatchIntro,
  onExploreCourses,
}: HeroSectionProps) {
  // 4 student avatars for social proof row
  const studentAvatars = [
    "/alumni/alumni_1.jpg",
    "/alumni/alumni_2.jpg",
    "/alumni/alumni_3.jpg",
    "/alumni/alumni_4.jpg",
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:h-screen flex items-center overflow-hidden bg-[#FBF8F4]"
    >
      {/* 1. Full Hero Background Image with 3D Rubik Transition Slideshow */}
      <div className="absolute right-0 inset-y-0 w-full lg:w-auto h-full z-0 flex justify-end overflow-hidden">
        <RubikHeroImage />
      </div>

      {/* 2. Shading Kiri 40% (Solid #FBF8F4 di area 0-40%, lalu memudar halus ke transparan) */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-[65%] xl:w-[58%] z-1 pointer-events-none bg-gradient-to-r from-[#FBF8F4] from-40% via-[#FBF8F4]/85 via-65% to-transparent to-100%" />

      {/* 3. Shading Atas 15% (Warna #FBF8F4 sama dengan shading kiri) */}
      <div className="absolute top-0 inset-x-0 h-[15%] z-2 pointer-events-none bg-gradient-to-b from-[#FBF8F4] via-[#FBF8F4]/75 to-transparent" />

      {/* 4. Shading Bawah (Warna #FBF8F4 sama dengan shading kiri, menutup batas bawah foto) */}
      <div className="absolute bottom-0 inset-x-0 h-[12%] sm:h-[15%] z-2 pointer-events-none bg-gradient-to-t from-[#FBF8F4] from-25% via-[#FBF8F4]/85 to-transparent" />

      {/* 5. Foreground Content Container (Diberi padding top agar menu navbar menyatu rapi di atas hero) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Teks di area shading 40% (Vertically Middle) */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start self-center">
            {/* Eyebrow: LEARN • TRAIN • EXCEL (Sesuai brand tag Hospitelle) */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.22em] uppercase font-sans">
                LEARN • TRAIN • EXCEL
              </span>
            </div>

            {/* Main Headline: Master Hospitality with Excellence */}
            <h1 className="text-4xl sm:text-[54px] lg:text-[66px] font-bold text-[#0D1E36] leading-[1.08] tracking-tight mb-5">
              <span className="font-serif block">Master Hospitality</span>
              <span className="font-script text-5xl sm:text-6xl lg:text-[76px] font-normal text-[#1E5086] -mt-1 block">
                with Excellence
              </span>
            </h1>

            {/* Subtitle Paragraph: Hospitality Training Focus */}
            <p className="text-[#4A5568] text-sm sm:text-base leading-relaxed max-w-lg mb-8 font-normal">
              Pelatihan perhotelan profesional berstandar bintang lima — kuasai keahlian Front Office, Housekeeping, dan Guest Service untuk akselerasi karir global impianmu.
            </p>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 mb-9 w-full sm:w-auto">
              {/* Primary Pill Button */}
              <a
                href="#featured-courses"
                onClick={onExploreCourses}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D1E36] hover:bg-[#1A3356] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition active:scale-[0.98]"
              >
                <span>Jelajahi Kelas Hospitality</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Secondary Pill Button */}
              <button
                onClick={onWatchIntro}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#0D1E36] border border-[#D5CBBA] text-xs sm:text-sm font-bold shadow-2xs hover:bg-[#FAF8F5] transition active:scale-[0.98]"
              >
                <div className="w-5 h-5 rounded-full bg-[#0D1E36] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                </div>
                <span>Tonton Video Intro</span>
              </button>
            </div>

            {/* Social Proof Row: 1,500+ Hotelier Terlatih */}
            <div className="flex items-center gap-3.5 pt-2">
              {/* Overlapping Avatars */}
              <div className="flex -space-x-2.5 overflow-hidden">
                {studentAvatars.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative w-9 h-9 rounded-full ring-2 ring-[#FBF8F4] overflow-hidden bg-neutral-200"
                  >
                    <Image
                      src={src}
                      alt={`Hotelier ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Counter Text */}
              <div className="leading-tight">
                <div className="font-bold text-xs sm:text-sm text-[#0D1E36]">
                  1,500+ Hotelier
                </div>
                <div className="text-[11px] text-[#718096]">
                  terlatih &amp; bersertifikasi global
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Ruang bebas agar foto staf housekeeping di sisi kanan tetap bersih & terlihat jelas */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
