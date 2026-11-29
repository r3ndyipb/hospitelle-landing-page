"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Clock,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
} from "lucide-react";
import { anvieoData, BootcampItem } from "@/lib/content";

interface BootcampSectionProps {
  onSelectBootcamp?: (bootcamp: BootcampItem) => void;
}

export function BootcampSection({ onSelectBootcamp }: BootcampSectionProps) {
  const bootcamps = anvieoData.bootcamps;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? bootcamps.length - 1 : prev - 1));
  }, [bootcamps.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === bootcamps.length - 1 ? 0 : prev + 1));
  }, [bootcamps.length]);

  // Auto-advance slider smoothly every 7s when not hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      goToNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  // Mobile swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      goToNext();
    } else if (diff < -50) {
      goToPrev();
    }
    setTouchStartX(null);
  };

  return (
    <section id="bootcamp" className="py-16 md:py-24 bg-white border-y border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            {/* Eyebrow dengan model garis di kiri */}
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                PROGRAM AKSELERASI KARIER HOTELIER
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0D1E36] tracking-tight">
              Bootcamp Hospitality dengan Jaminan Penyaluran Kerja
            </h2>
            <p className="text-sm text-[#5A6474] mt-2 max-w-2xl leading-relaxed">
              Pelatihan intensif 10–16 minggu dengan mentoring 1-on-1 bersama praktisi hotel bintang 5, sertifikasi BNSP &amp; ACCSTP, dan jaminan interview di 120+ jaringan hotel &amp; kapal pesiar mitra.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-full border border-emerald-200 flex items-center gap-1.5 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>SLA Review &lt;12 Jam</span>
            </span>
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#0D1E36] bg-[#FBF8F4] px-3.5 py-2 rounded-full border border-[#EAE6DF]">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Garansi Interview 100%</span>
            </div>
          </div>
        </div>

        {/* Quick Program Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {bootcamps.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#0D1E36] text-white border-[#0D1E36] shadow-sm"
                    : "bg-[#FAF7F2] text-[#5A6474] border-[#EAE6DF] hover:bg-white hover:text-[#0D1E36]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? "bg-amber-400" : "bg-[#A0AEC0]"
                  }`}
                />
                <span>
                  {item.batch}: {item.disciplineBadge.replace("JALUR ", "")}
                </span>
              </button>
            );
          })}
        </div>

        {/* 1 Card Showcase Slider Viewport (50% Gambar di kiri, 50% Keterangan di kanan) */}
        <div
          className="relative rounded-3xl overflow-hidden border border-[#EAE6DF] bg-white shadow-md"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex w-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {bootcamps.map((item, idx) => {
              const nextIdx = (idx + 1) % bootcamps.length;
              const nextItem = bootcamps[nextIdx];

              return (
                <div
                  key={item.id}
                  className="min-w-full w-full shrink-0 grid grid-cols-1 lg:grid-cols-2"
                >
                  {/* Left Column (50% Gambar) */}
                  <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] w-full bg-[#0D1E36] overflow-hidden group">
                    <Image
                      src={item.image || "/hero-front-office.jpg"}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={idx === 0}
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E36]/95 via-[#0D1E36]/25 to-black/35" />

                    {/* Top Overlay Badges */}
                    <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 z-10">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-white text-[#0D1E36] shadow-sm">
                          {item.batch}
                        </span>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#0D1E36]/85 text-white backdrop-blur-md border border-white/20">
                          {item.disciplineBadge}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400 text-[#0D1E36] shadow-sm font-sans">
                        {item.quota}
                      </span>
                    </div>

                    {/* Bottom Overlay Info on Image */}
                    <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-xs font-medium w-fit">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{item.mode}</span>
                      </div>
                      <div className="text-white/80 text-xs font-light">
                        1-on-1 Mentoring Praktisi • Portofolio Real-Case Standar Bintang 5
                      </div>
                    </div>
                  </div>

                  {/* Right Column (50% Keterangan) */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FDFBF7]">
                    <div>
                      {/* Meta Tags Row */}
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE6DF] text-xs font-bold text-[#0D1E36] shadow-2xs">
                          <Clock className="w-3.5 h-3.5 text-[#0D1E36]" />
                          <span>{item.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 shadow-2xs">
                          <Award className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Sertifikasi BNSP &amp; ACCSTP</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1E36] mb-3 leading-snug">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-[15px] text-[#5A6474] leading-relaxed mb-6">
                        {item.desc}
                      </p>

                      {/* Highlights Grid */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold text-[#0D1E36] uppercase tracking-wider mb-3">
                          Kurikulum &amp; Output Kompetensi:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.highlights.map((h, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-[#EAE6DF] shadow-2xs text-xs font-semibold text-[#0D1E36]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Row & Next Slide Preview */}
                    <div className="pt-6 border-t border-[#EAE6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        onClick={() => onSelectBootcamp?.(item)}
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0D1E36] hover:bg-[#1A3356] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition active:scale-[0.98]"
                      >
                        <span>Daftar {item.batch} Sekarang</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      {/* Slider menampilkan slider selanjutnya */}
                      <button
                        onClick={goToNext}
                        title={`Lihat program berikutnya: ${nextItem.title}`}
                        className="group/next flex items-center gap-3 p-2.5 pr-4 rounded-2xl bg-white border border-[#EAE6DF] hover:border-[#0D1E36]/30 hover:bg-[#FAF8F5] text-left transition shadow-2xs"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#0D1E36] text-white flex items-center justify-center group-hover/next:scale-105 transition shrink-0">
                          <ChevronRight className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold text-[#718096] uppercase tracking-wider">
                            Berikutnya ({nextItem.batch})
                          </div>
                          <div className="text-xs font-bold text-[#0D1E36] truncate max-w-[150px] sm:max-w-[180px]">
                            {nextItem.title}
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Carousel Controls Bar */}
        <div className="flex items-center justify-between mt-6 px-2">
          {/* Slide Indicator & Dots */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-[#0D1E36]">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(bootcamps.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              {bootcamps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Pindah ke program slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === currentIndex
                      ? "w-8 bg-[#0D1E36]"
                      : "w-2 bg-[#D5CBBA] hover:bg-[#0D1E36]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Previous / Next Arrow Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={goToPrev}
              aria-label="Program sebelumnya"
              className="w-10 h-10 rounded-full border border-[#D5CBBA] bg-white hover:bg-[#FAF8F5] text-[#0D1E36] flex items-center justify-center transition shadow-2xs active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              aria-label="Program selanjutnya"
              className="w-10 h-10 rounded-full border border-[#0D1E36] bg-[#0D1E36] hover:bg-[#1A3356] text-white flex items-center justify-center transition shadow-2xs active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
