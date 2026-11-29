"use client";

import React, { useState } from "react";
import { Play, CheckCircle2 } from "lucide-react";

export function LaptopClassroomPreview() {
  const [activeLesson, setActiveLesson] = useState(1);

  const lessons = [
    { id: 1, title: "1. Guest Lifecycle & Struktur Hotel Bintang 5", duration: "12:15", done: true },
    { id: 2, title: "2. SOP Resepsionis: Registrasi & Keycard", duration: "18:40", done: true },
    { id: 3, title: "3. Praktik Opera PMS Cloud: Check-In & Billing", duration: "24:20", done: false },
    { id: 4, title: "4. Handling Guest Complaints: Metode HEARD", duration: "19:05", done: false },
    { id: 5, title: "5. VIP & Diplomatic Protocol Service Sequence", duration: "15:50", done: false },
    { id: 6, title: "6. Night Audit, Kasir & Room Status", duration: "32:15", done: false },
  ];

  return (
    <section id="classroom" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-[#FBF8F4] to-[#F3EFE8]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center justify-center gap-2 mb-2">
            <span className="text-xs font-bold tracking-widest text-[#5B3FFF] uppercase">
              Virtual Hotelier Classroom &amp; Opera PMS Simulator
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191B26] tracking-tight mb-3">
            Simulasi Sistem Perhotelan Nyata Langsung di Layar Anda
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6474] leading-relaxed">
            Akses materi video berdefinisi tinggi, simulasi interaktif Opera PMS Cloud, panduan SOP perhotelan standar bintang 5, dan review role-play dengan feedback praktisi &lt;24 jam.
          </p>
        </div>

        {/* Study Desk Mockup Wrapper matching the desk foreground of reference image */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Laptop Mockup */}
          <div className="relative mx-auto w-full max-w-3xl rounded-[28px] bg-[#1E1E28] p-3 sm:p-4 shadow-[0_30px_70px_rgba(0,0,0,0.25)] border-4 border-[#323242]">
            {/* Laptop Camera dot */}
            <div className="w-2 h-2 rounded-full bg-neutral-600 mx-auto mb-2.5"></div>

            {/* Laptop Screen Bezel */}
            <div className="rounded-2xl overflow-hidden bg-[#10111A] text-white aspect-[16/10] flex flex-col sm:flex-row">
              {/* Left Screen: Video Player */}
              <div className="flex-1 bg-black/90 p-4 sm:p-6 flex flex-col justify-between relative group">
                <div className="flex items-center justify-between text-xs text-white/70 z-10">
                  <span className="font-semibold text-white text-xs sm:text-sm">
                    Certified Front Desk &amp; Opera PMS Specialist
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-[10px]">
                    HD 1080p
                  </span>
                </div>

                {/* Central Play Indicator */}
                <div className="my-auto text-center flex flex-col items-center z-10">
                  <div className="w-14 h-14 rounded-full bg-[#5B3FFF] text-white flex items-center justify-center shadow-lg shadow-[#5B3FFF]/40 cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>
                  <span className="text-xs text-white/80 mt-3 font-medium">
                    Lesson {activeLesson}: {lessons.find((l) => l.id === activeLesson)?.title}
                  </span>
                </div>

                {/* Video Progress Bar */}
                <div className="space-y-1.5 z-10">
                  <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                    <div className="h-full bg-[#5B3FFF] w-1/3 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-white/60">
                    <span>05:40</span>
                    <span>{lessons.find((l) => l.id === activeLesson)?.duration || "18:24"}</span>
                  </div>
                </div>

                {/* Subtle Ambient Glow */}
                <div className="absolute inset-0 bg-radial from-[#5B3FFF]/15 to-transparent pointer-events-none"></div>
              </div>

              {/* Right Screen: Course Content Sidebar */}
              <div className="w-full sm:w-64 bg-[#181924] border-t sm:border-t-0 sm:border-l border-white/10 p-3 sm:p-4 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-bold text-white/80 uppercase tracking-wider mb-3">
                    Course Content
                  </div>

                  <div className="space-y-1.5">
                    {lessons.map((lesson) => {
                      const isActive = activeLesson === lesson.id;
                      return (
                        <div
                          key={lesson.id}
                          onClick={() => setActiveLesson(lesson.id)}
                          className={`flex items-center justify-between p-2 rounded-xl text-xs cursor-pointer transition ${
                            isActive
                              ? "bg-[#5B3FFF] text-white font-bold"
                              : "text-white/70 hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            {lesson.done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0" />
                            )}
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          <span className="text-[10px] text-white/50 shrink-0">
                            {lesson.duration}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 mt-2 text-center">
                  <span className="text-[10px] text-white/50 block">
                    Hospitelle Cloud Opera PMS Simulator Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Laptop Base Lip */}
            <div className="w-32 h-1.5 bg-[#454558] rounded-full mx-auto mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
