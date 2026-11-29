"use client";

import React from "react";
import { Clock, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { anvieoData, BootcampItem } from "@/lib/content";

interface BootcampSectionProps {
  onSelectBootcamp?: (bootcamp: BootcampItem) => void;
}

export function BootcampSection({ onSelectBootcamp }: BootcampSectionProps) {
  const bootcamps = anvieoData.bootcamps;

  return (
    <section id="bootcamp" className="py-16 md:py-24 bg-white border-y border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            {/* Eyebrow dengan model garis di kiri seperti hero */}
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
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>SLA Review &lt;12 Jam</span>
            </span>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bootcamps.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl p-6 bg-[#FBF8F4] border border-[#EAE6DF] hover:border-[#5B3FFF]/40 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Batch & Quota Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-black/5 text-[#191B26]">
                    {item.batch}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.accentBg}`}>
                    {item.quota}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-lg text-[#191B26] mb-2 leading-snug group-hover:text-[#5B3FFF] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#5A6474] leading-relaxed mb-6 line-clamp-3">
                  {item.desc}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#2D3E53]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[#EAE6DF]/70 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-[#7A8699]">
                  <Clock className="w-3.5 h-3.5 text-[#5B3FFF]" />
                  <span>{item.duration}</span>
                </div>

                <button
                  onClick={() => onSelectBootcamp?.(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FFF] hover:text-[#4B2FE6] transition group-hover:translate-x-1"
                >
                  <span>Daftar Batch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
