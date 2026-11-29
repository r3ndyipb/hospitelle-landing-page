"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { anvieoData } from "@/lib/content";

export function HiringPartnersSection({
  onCorporateClick,
}: {
  onCorporateClick?: () => void;
}) {
  const partners = anvieoData.partners;

  return (
    <section id="hiring-partner" className="py-16 md:py-20 bg-[#FBF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Network Banner */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          {/* Eyebrow dengan model garis */}
          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
            <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
              JEJARING REKRUTMEN &amp; PENYALURAN KERJA
            </span>
            <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1E36]">
            Dipercaya oleh 120+ Jaringan Hotel Bintang 5 &amp; Kapal Pesiar Dunia
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6474] mt-2">
            Alumni Hospitelle Academy aktif berkarya dan memimpin standar pelayanan di berbagai resort luxury dan hotelier bintang lima.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-4 border border-[#EAE6DF] shadow-2xs hover:shadow-md hover:border-[#5B3FFF]/40 transition text-center flex flex-col items-center justify-center min-h-[90px]"
            >
              <span className="font-serif font-bold text-sm sm:text-base text-[#191B26]">
                {p.name}
              </span>
              <span className="text-[10px] font-semibold text-[#7A8699] mt-0.5">
                {p.badge}
              </span>
            </div>
          ))}
        </div>

        {/* Corporate Training & CSR Callout Banner */}
        <div
          id="corporate-training"
          className="rounded-3xl bg-gradient-to-br from-[#191B26] via-[#212435] to-[#12141F] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5B3FFF]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                Tingkatkan Kapabilitas Tim Hotel Anda dengan Corporate Training Hospitelle
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                Kami merancang kurikulum pelatihan kustom untuk jaringan hotel bintang 5, resort luxury, restoran fine dining, dan operator kapal pesiar meliputi standardisasi SOP layanan, implementasi Opera PMS, audit HACCP dapur, dan pelatihan service excellence.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:items-end">
              <button
                onClick={onCorporateClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold shadow-lg transition flex items-center justify-center gap-2"
              >
                <span>Konsultasi Corporate Training Hotel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
