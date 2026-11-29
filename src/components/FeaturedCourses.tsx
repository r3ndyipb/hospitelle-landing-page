"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Play, Bookmark, ArrowRight, UserCheck } from "lucide-react";
import { anvieoData, FeaturedCourse } from "@/lib/content";

interface FeaturedCoursesProps {
  onSelectCourse?: (course: FeaturedCourse) => void;
}

export function FeaturedCourses({ onSelectCourse }: FeaturedCoursesProps) {
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const courses = anvieoData.featuredCourses;

  // Duplicate for seamless 100% infinite loop slider
  const marqueeCourses = [...courses, ...courses];

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="featured-courses" className="py-14 md:py-20 scroll-mt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            {/* Eyebrow dengan model garis di kiri seperti hero */}
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                KELAS PILIHAN &amp; STANDAR BINTANG LIMA
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D1E36]">
              Featured Hospitality Courses
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex text-xs font-bold text-[#1E5086] bg-[#EBF2F8] px-3.5 py-1.5 rounded-full border border-[#D5E3EF] shrink-0">
              Standar Bintang 5 · Praktik Industri
            </span>
            <a
              href="#learning-paths"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E5086] hover:text-[#0D1E36] transition shrink-0"
            >
              <span>Lihat semua kurikulum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Infinite Loop Slider Track */}
        <div className="relative w-full overflow-hidden py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          {/* Subtle gradient masks for smooth entry and exit */}
          <div className="absolute left-0 inset-y-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-r from-[#FBF8F4] via-[#FBF8F4]/80 to-transparent" />
          <div className="absolute right-0 inset-y-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-l from-[#FBF8F4] via-[#FBF8F4]/80 to-transparent" />

          {/* Marquee Track: bergerak mulus tanpa henti, berhenti saat kursor diarahkan */}
          <div className="animate-marquee-courses flex gap-6">
            {marqueeCourses.map((course, idx) => (
              <div
                key={`${course.id}-${idx}`}
                onClick={() => onSelectCourse?.(course)}
                className="w-[280px] sm:w-[320px] md:w-[340px] shrink-0 bg-white rounded-3xl overflow-hidden border border-[#EAE6DF] shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group select-none"
              >
                {/* Thumbnail Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="360px"
                  />

                  {/* Discipline Tag Top-Left */}
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold">
                    {course.disciplineTag}
                  </div>

                  {/* Duration Badge Bottom-Right */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-white" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] text-[#7A8699] font-medium mb-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-[#1E5086]" />
                      <span>{course.instructor}</span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-[#191B26] mb-1.5 leading-snug group-hover:text-[#1E5086] transition-colors line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-xs text-[#7A8699] leading-relaxed mb-4 line-clamp-2">
                      {course.desc}
                    </p>
                  </div>

                  {/* Price, Rating & Bookmark Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#F2EEE7]">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-sm text-[#0D1E36]">
                        {course.price}
                      </span>
                      {/* Rating Stars & Count */}
                      <div className="flex items-center gap-1 text-xs">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-[#191B26] text-xs">
                          {course.rating}
                        </span>
                        <span className="text-[10px] text-[#7A8699]">
                          ({course.reviewsCount})
                        </span>
                      </div>
                    </div>

                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => toggleBookmark(course.id, e)}
                      aria-label="Simpan Kursus"
                      className="p-2 rounded-xl text-[#7A8699] hover:text-[#1E5086] hover:bg-[#EBF2F8] transition"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          bookmarked[course.id]
                            ? "fill-[#1E5086] text-[#1E5086]"
                            : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
