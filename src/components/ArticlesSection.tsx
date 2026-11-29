"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Clock, Calendar, ArrowRight, X } from "lucide-react";
import { anvieoData, ArticleItem } from "@/lib/content";

export function ArticlesSection() {
  const articles = anvieoData.articles;
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  // Duplicate for seamless 100% infinite marquee loop
  const marqueeArticles = [...articles, ...articles];

  return (
    <section id="case-study" className="py-16 md:py-24 bg-white border-t border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            {/* Eyebrow dengan model garis di kiri seperti hero */}
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                HOSPITALITY INSIGHTS &amp; OPERATIONAL RESEARCH
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0D1E36] tracking-tight">
              Warta Industri Perhotelan, Standar Layanan &amp; Riset Operasional
            </h2>
            <p className="text-sm text-[#5A6474] mt-2 max-w-2xl leading-relaxed">
              Publikasi wawasan mendalam dari instruktur praktisi dan dewan pengajar Hospitelle mengenai standar pelayanan bintang 5, protokol tamu VVIP, audit HACCP dapur, dan strategi revenue management.
            </p>
          </div>

          <span className="text-xs font-bold text-[#1E5086] bg-[#EBF2F8] px-3.5 py-1.5 rounded-full border border-[#D5E3EF] shrink-0">
            Disusun Praktisi · Terbit Mingguan
          </span>
        </div>

        {/* Infinite Marquee Loop Slider */}
        <div className="relative w-full overflow-hidden py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          {/* Subtle gradient masks for smooth entry and exit */}
          <div className="absolute left-0 inset-y-0 w-16 sm:w-28 z-10 pointer-events-none bg-gradient-to-r from-white via-white/80 to-transparent" />
          <div className="absolute right-0 inset-y-0 w-16 sm:w-28 z-10 pointer-events-none bg-gradient-to-l from-white via-white/80 to-transparent" />

          {/* Marquee Track: bergerak mulus tanpa henti, berhenti saat kursor diarahkan */}
          <div className="animate-marquee flex gap-6">
            {marqueeArticles.map((art, idx) => (
              <article
                key={`${art.id}-${idx}`}
                onClick={() => setSelectedArticle(art)}
                className="w-[320px] sm:w-[360px] md:w-[390px] shrink-0 bg-[#FBF8F4] rounded-3xl overflow-hidden border border-[#EAE6DF] hover:border-[#1E5086]/50 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group select-none"
              >
                {/* Banner Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="400px"
                  />

                  {/* Category Badge Top-Left */}
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-[10px] font-bold shadow-md"
                    style={{ backgroundColor: art.categoryColor }}
                  >
                    {art.category}
                  </div>

                  {/* Read time Bottom-Right */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#7A8699] mb-2 font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{art.date}</span>
                      </span>
                      <span>•</span>
                      <span className="text-emerald-600 font-bold">PEER-REVIEWED</span>
                    </div>

                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#0D1E36] mb-2 leading-snug group-hover:text-[#1E5086] transition-colors line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="text-xs text-[#5A6474] leading-relaxed line-clamp-3 mb-5">
                      {art.excerpt}
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="pt-4 border-t border-[#EAE6DF] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0"
                        style={{ backgroundColor: art.categoryColor }}
                      >
                        {art.authorInitial}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0D1E36]">
                          {art.author}
                        </div>
                        <div className="text-[11px] text-[#7A8699]">
                          {art.authorRole}
                        </div>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-[#1E5086] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>Baca</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Modal Baca Artikel */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden mb-6">
                <Image
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div
                className="inline-block px-3 py-1 rounded-full text-white text-[11px] font-bold mb-3"
                style={{ backgroundColor: selectedArticle.categoryColor }}
              >
                {selectedArticle.category}
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#0D1E36] mb-3 leading-tight">
                {selectedArticle.title}
              </h3>

              <div className="flex items-center gap-3 text-xs text-[#7A8699] pb-4 mb-5 border-b border-[#EAE6DF]">
                <span>
                  Penulis: <strong>{selectedArticle.author}</strong> ({selectedArticle.authorRole})
                </span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <p className="text-sm text-[#4A5568] leading-relaxed mb-6 font-serif">
                {selectedArticle.excerpt}
              </p>

              <div className="p-4 rounded-2xl bg-white border border-[#EAE6DF] text-xs text-[#5A6474] space-y-2 mb-6">
                <p className="font-semibold text-[#0D1E36]">
                  Key Takeaways Praktisi:
                </p>
                <p>1. Pelayanan tamu hotel luxury bertumpu pada standar konsistensi, empati tulus, dan kesigapan service recovery (HEARD).</p>
                <p>2. Kepatuhan audit HACCP dan sanitasi higienitas pangan menjadi fondasi kepercayaan operasional F&amp;B dan dapur komersial.</p>
                <p>3. Standar kurikulum Hospitelle selalu diselaraskan dengan sertifikasi BNSP Pariwisata &amp; ASEAN ACCSTP serta praktik hotel bintang lima.</p>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 rounded-full bg-[#0D1E36] hover:bg-[#1A3356] text-white text-xs font-bold transition shadow-md"
                >
                  Selesai Membaca
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
