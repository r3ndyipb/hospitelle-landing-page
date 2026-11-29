"use client";

import React from "react";
import {
  Bell,
  Sparkles,
  Coffee,
  ChefHat,
  BarChart2,
  CalendarDays,
  Compass,
  Ship,
  Award,
  Laptop,
  ArrowRight,
} from "lucide-react";
import { anvieoData } from "@/lib/content";

interface PopularCategoriesProps {
  onSelectCategory?: (categoryId: string) => void;
}

export function PopularCategories({ onSelectCategory }: PopularCategoriesProps) {
  const categories = anvieoData.categories;

  const iconMap: Record<string, React.ElementType> = {
    concierge: Bell,
    housekeeping: Sparkles,
    fnb: Coffee,
    culinary: ChefHat,
    sales: BarChart2,
    events: CalendarDays,
    travel: Compass,
    cruise: Ship,
    management: Award,
    digital: Laptop,
  };

  return (
    <section id="categories" className="py-14 md:py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            {/* Eyebrow dengan model garis di kiri seperti hero */}
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                KURIKULUM STANDAR INDUSTRI PERHOTELAN GLOBAL (BNSP &amp; ACCSTP)
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D1E36] leading-tight">
              Tentukan tujuan karier dan<br className="hidden sm:inline" /> pilih alur belajar yang sesuai.
            </h2>
          </div>

          <a
            href="#featured-courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5086] hover:text-[#0D1E36] transition shrink-0"
          >
            <span>Lihat semua kurikulum</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 10 Cards Grid with unified Biru Dof theme (2 rows of 5 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {categories.map((cat) => {
            const Icon = iconMap[cat.iconName] || Bell;
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory?.(cat.id)}
                className="bg-white rounded-2xl p-5 border border-[#EAE6DF] shadow-2xs hover:shadow-md hover:-translate-y-1 hover:border-[#1E5086]/40 transition-all cursor-pointer flex flex-col items-center text-center group"
              >
                {/* Icon Squircle: 1 Warna Biru Dof */}
                <div
                  className="w-12 h-12 rounded-xl bg-[#EBF2F8] text-[#1E5086] border border-[#D5E3EF] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#1E5086] group-hover:text-white transition-all duration-300"
                >
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>

                {/* Category Title */}
                <h3 className="font-bold text-xs sm:text-sm text-[#191B26] mb-1.5 leading-snug group-hover:text-[#1E5086] transition-colors">
                  {cat.name}
                </h3>

                {/* Subtitle Description */}
                <p className="text-[11px] text-[#7A8699] leading-tight line-clamp-2">
                  {cat.desc}
                </p>

                {/* Module count badge Biru Dof */}
                <span className="mt-3 text-[10px] font-semibold text-[#1E5086] bg-[#EBF2F8] px-2.5 py-0.5 rounded-full border border-[#D5E3EF]/70">
                  {cat.count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
