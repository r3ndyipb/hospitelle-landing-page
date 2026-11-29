"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Video, Calendar, Sparkles, Star } from "lucide-react";

interface MentorshipSectionProps {
  onStartLearning?: () => void;
  onConsultationClick?: () => void;
}

export function MentorshipSection({
  onStartLearning,
  onConsultationClick,
}: MentorshipSectionProps) {
  return (
    <section
      id="mentorship"
      className="relative min-h-[660px] lg:min-h-[720px] xl:min-h-[760px] flex items-center overflow-hidden bg-[#FBF8F4]"
    >
      {/* 1. Full Image on Left Side (Preserve full height aspect ratio, student facing right towards the text) */}
      <div className="absolute left-0 inset-y-0 w-full lg:w-auto h-full z-0 flex justify-start overflow-hidden">
        <div className="relative w-full lg:w-auto h-full lg:aspect-[1024/576]">
          <Image
            src="/hero-learning-mentorship.jpg"
            alt="Interactive 1-on-1 Online Hospitality Mentorship"
            fill
            priority
            className="object-cover object-[15%_center] lg:object-contain lg:object-left"
            sizes="(max-width: 1024px) 100vw, 65vw"
          />
        </div>
      </div>

      {/* 2. Shading Kanan (Solid #FBF8F4 di area teks kanan, memudar halus ke arah gambar di kiri tanpa menabrak teks) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[70%] xl:w-[65%] z-1 pointer-events-none bg-gradient-to-l from-[#FBF8F4] from-50% via-[#FBF8F4]/95 via-75% to-transparent to-100%" />

      {/* 3. Shading Atas 15% (Warna #FBF8F4 senada hero) */}
      <div className="absolute top-0 inset-x-0 h-[15%] z-2 pointer-events-none bg-gradient-to-b from-[#FBF8F4] via-[#FBF8F4]/75 to-transparent" />

      {/* 4. Shading Bawah 15% (Warna #FBF8F4 senada hero) */}
      <div className="absolute bottom-0 inset-x-0 h-[15%] z-2 pointer-events-none bg-gradient-to-t from-[#FBF8F4] from-25% via-[#FBF8F4]/85 to-transparent" />

      {/* 5. Foreground Content Container (Text & CTA on the Right Column) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Spacer: Memberikan ruang bersih agar foto belajar interaktif di sisi kiri tampak jelas */}
          <div className="hidden lg:block lg:col-span-6 pointer-events-none" />

          {/* Right Column: Teks di area shading kanan (Vertically Middle, Rata Kanan) */}
          <div className="lg:col-span-6 flex flex-col items-end text-right self-center lg:pl-4 xl:pl-8">
            {/* Eyebrow: FLEXIBLE STUDY • 1-ON-1 MENTORSHIP dengan garis di sebelah kanan */}
            <div className="flex items-center justify-end gap-3 mb-5">
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.22em] uppercase font-sans">
                FLEXIBLE STUDY • 1-ON-1 MENTORSHIP
              </span>
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
            </div>

            {/* Main Headline: Belajar Fleksibel, Dibimbing Praktisi Hospitality */}
            <h2 className="text-4xl sm:text-[52px] lg:text-[62px] font-bold text-[#0D1E36] leading-[1.08] tracking-tight mb-5 text-right">
              <span className="font-serif block">Belajar Fleksibel,</span>
              <span className="font-script text-5xl sm:text-6xl lg:text-[72px] font-normal text-[#1E5086] -mt-1 block">
                Dibimbing Praktisi Hospitality
              </span>
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-[#4A5568] text-sm sm:text-base leading-relaxed max-w-lg mb-7 font-normal text-right">
              Akses modul video interaktif kapan saja dan ikuti sesi konsultasi 1-on-1 langsung bersama General Manager serta Head of Department perhotelan bintang lima terkemuka.
            </p>

            {/* Value Highlights Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8 w-full max-w-lg">
              <div className="flex flex-row-reverse items-start gap-3 p-3.5 rounded-2xl bg-white/75 border border-[#E8DEC8] shadow-2xs text-right">
                <div className="w-8 h-8 rounded-xl bg-[#0D1E36] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0D1E36]">1-on-1 Live Mentoring</div>
                  <div className="text-[11px] text-[#718096]">Bedah SOP &amp; konsultasi privat</div>
                </div>
              </div>

              <div className="flex flex-row-reverse items-start gap-3 p-3.5 rounded-2xl bg-white/75 border border-[#E8DEC8] shadow-2xs text-right">
                <div className="w-8 h-8 rounded-xl bg-[#0D1E36] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0D1E36]">Jadwal Fleksibel 24/7</div>
                  <div className="text-[11px] text-[#718096]">Belajar mandiri kapan saja</div>
                </div>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center justify-end gap-4 mb-7 w-full sm:w-auto">
              {/* Secondary Pill Button: Konsultasi Program Gratis */}
              <button
                onClick={onConsultationClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#0D1E36] border border-[#D5CBBA] text-xs sm:text-sm font-bold shadow-2xs hover:bg-[#FAF8F5] transition active:scale-[0.98]"
              >
                <div className="w-5 h-5 rounded-full bg-[#0D1E36] text-white flex items-center justify-center">
                  <Sparkles className="w-2.5 h-2.5 fill-white" />
                </div>
                <span>Konsultasi Program Gratis</span>
              </button>

              {/* Primary Pill Button: Mulai Belajar Sekarang */}
              <a
                href="#featured-courses"
                onClick={onStartLearning}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D1E36] hover:bg-[#1A3356] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition active:scale-[0.98]"
              >
                <span>Mulai Belajar Sekarang</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Social Proof / Rating */}
            <div className="flex items-center justify-end gap-3 pt-1">
              <div className="text-xs font-semibold text-[#0D1E36] text-right">
                4.9/5.0{" "}
                <span className="text-[#718096] font-normal">
                  • dari 1,200+ ulasan siswa aktif
                </span>
              </div>
              <div className="flex items-center text-[#F5A623]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F5A623]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
