"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle, TrendingUp, Briefcase, Award, X } from "lucide-react";
import { anvieoData, AlumniItem } from "@/lib/content";

export function AlumniImpactSection() {
  const alumni = anvieoData.alumni;
  const [selectedAlumni, setSelectedAlumni] = useState<AlumniItem | null>(null);

  return (
    <section id="capaian-dampak" className="py-16 md:py-24 bg-[#FBF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFFF] text-[#5B3FFF] text-xs font-bold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Rekam Jejak Alumni Hotelier Terverifikasi</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191B26] tracking-tight mb-3">
            Dampak Nyata Karier &amp; Kisah Sukses Hotelier
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6474] leading-relaxed">
            Lulusan Hospitelle Academy berhasil menembus peran strategis di jaringan hotel bintang 5 dunia, luxury resort, dan kapal pesiar internasional dengan akselerasi karier nyata.
          </p>
        </div>

        {/* 4 Alumni Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {alumni.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedAlumni(item)}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE6DF] shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
            >
              {/* Image Banner */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 300px"
                />

                {/* Salary Jump Badge Top-Right */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow-md flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>{item.salaryJump}</span>
                </div>

                {/* Company Tag Bottom-Left */}
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-amber-300" />
                  <span>{item.company}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#5B3FFF] uppercase tracking-wider mb-1">
                    {item.course}
                  </div>

                  <h3 className="font-serif font-bold text-base text-[#191B26] mb-1 group-hover:text-[#5B3FFF] transition-colors">
                    {item.name}
                  </h3>

                  <div className="text-xs text-[#7A8699] font-medium mb-3">
                    {item.role}
                  </div>

                  <p className="text-xs text-[#5A6474] leading-relaxed line-clamp-3 italic mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Verified Pill & Skills */}
                <div className="pt-3 border-t border-[#F2EEE7] flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>TERVERIFIKASI</span>
                  </span>

                  <span className="text-[11px] font-bold text-[#5B3FFF] group-hover:underline">
                    Baca Kisah →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detail Alumni Story */}
        {selectedAlumni && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-xl bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedAlumni(null)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#D5CBBA]">
                  <Image
                    src={selectedAlumni.image}
                    alt={selectedAlumni.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md mb-1 border border-emerald-200">
                    <TrendingUp className="w-3 h-3" />
                    <span>{selectedAlumni.salaryJump}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#191B26]">
                    {selectedAlumni.name}
                  </h3>
                  <p className="text-xs text-[#7A8699]">
                    {selectedAlumni.role} di <strong>{selectedAlumni.company}</strong>
                  </p>
                </div>
              </div>

              <h4 className="font-serif text-lg font-bold text-[#191B26] mb-3 leading-snug">
                {selectedAlumni.headline}
              </h4>

              <div className="p-4 rounded-2xl bg-white border border-[#EAE6DF] mb-5">
                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed italic">
                  &ldquo;{selectedAlumni.quote}&rdquo;
                </p>
              </div>

              <div className="mb-6">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#191B26] mb-2">
                  Keahlian Utama yang Dikuasai:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {selectedAlumni.keySkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-[#F3EFFF] text-[#5B3FFF] text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedAlumni(null)}
                  className="px-6 py-2.5 rounded-full bg-[#5B3FFF] text-white text-xs font-bold hover:bg-[#4B2FE6] transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
