"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { anvieoData } from "@/lib/content";

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

interface FooterProps {
  onLoginClick?: () => void;
  onTokenClick?: () => void;
}

export function Footer({ onLoginClick, onTokenClick }: FooterProps) {
  const currentYear = 2026;
  const brand = anvieoData.brand;

  return (
    <footer className="border-t border-[#162D4D] bg-[#0D1E36] text-white pt-16 pb-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid: Brand Column + 5 Link Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Alamat Resmi (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-4">
            {/* White Hospitelle Logo (Diperbesar 10%) */}
            <a href="#hero" className="flex items-center mb-5 group">
              <div className="relative h-12 sm:h-[58px] lg:h-[62px] w-auto flex items-center group-hover:scale-[1.02] transition-transform">
                <Image
                  src="/hospitelle-logo-white.png"
                  alt="Hospitelle — Learn • Train • Excel"
                  width={245}
                  height={81}
                  className="h-12 sm:h-[58px] lg:h-[62px] w-auto object-contain"
                />
              </div>
            </a>

            <div className="flex items-start gap-2.5 text-xs text-white/70 leading-relaxed mb-6 max-w-sm">
              <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
              <span>{brand.address}</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 mb-2">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0D1E36] transition shadow-2xs"
              >
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0D1E36] transition shadow-2xs"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0D1E36] transition shadow-2xs"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2-6: 5 Menu Categories (8 Cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-4 lg:gap-6">
            {/* 1. Belajar */}
            <div>
              <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-3.5">
                Belajar
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="/#featured-courses" className="hover:text-white transition">
                    Katalog kelas
                  </a>
                </li>
                <li>
                  <a href="/learning-path" className="hover:text-white transition">
                    Learning Path
                  </a>
                </li>
                <li>
                  <a href="/#bootcamp" className="hover:text-white transition">
                    Dicoding Bootcamp
                  </a>
                </li>
                <li>
                  <button
                    onClick={onTokenClick}
                    className="hover:text-white transition text-left"
                  >
                    Rewards
                  </button>
                </li>
              </ul>
            </div>

            {/* 2. Produk */}
            <div>
              <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-3.5">
                Produk
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#featured-courses" className="hover:text-white transition">
                    Challenge
                  </a>
                </li>
                <li>
                  <a href="#case-study" className="hover:text-white transition">
                    Event
                  </a>
                </li>
                <li>
                  <a href="#mentorship" className="hover:text-white transition">
                    Langganan
                  </a>
                </li>
              </ul>
            </div>

            {/* 3. Solusi */}
            <div>
              <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-3.5">
                Solusi
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#corporate-training" className="hover:text-white transition">
                    Corporate Training
                  </a>
                </li>
                <li>
                  <a href="#hiring-partner" className="hover:text-white transition">
                    Dicoding Bangun Negeri
                  </a>
                </li>
              </ul>
            </div>

            {/* 4. Resource */}
            <div>
              <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-3.5">
                Resource
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#case-study" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#corporate-training" className="hover:text-white transition">
                    Pusat bantuan
                  </a>
                </li>
              </ul>
            </div>

            {/* 5. Perusahaan */}
            <div>
              <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-3.5">
                Perusahaan
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#hero" className="hover:text-white transition">
                    Tentang kami
                  </a>
                </li>
                <li>
                  <a href="#hiring-partner" className="hover:text-white transition">
                    Karier
                  </a>
                </li>
                <li>
                  <a href="#corporate-training" className="hover:text-white transition">
                    Hubungi kami
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-white transition">
                    Aturan Penggunaan
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="hover:text-white transition">
                    Kebijakan Privasi
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            &copy; {currentYear} Hospitelle. Learn • Train • Excel. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#terms" className="hover:text-white transition">
              Aturan Penggunaan
            </a>
            <span>•</span>
            <a href="#privacy" className="hover:text-white transition">
              Kebijakan Privasi
            </a>
            <span>•</span>
            <button onClick={onLoginClick} className="hover:text-white transition">
              Portal Masuk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
