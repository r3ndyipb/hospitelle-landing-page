"use client";

import React, { useState } from "react";
import { Bell, Sparkles, ChefHat, Check, ArrowRight, Target, Plus } from "lucide-react";
import { anvieoData, StudyGoal } from "@/lib/content";

export function LearningDashboard() {
  const [goals, setGoals] = useState<StudyGoal[]>(anvieoData.studyGoals);
  const [newGoalText, setNewGoalText] = useState("");
  const [showInput, setShowInput] = useState(false);
  const journey = anvieoData.learningJourney;

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    setGoals((prev) => [
      ...prev,
      { id: `goal-${Date.now()}`, text: newGoalText.trim(), completed: false },
    ]);
    setNewGoalText("");
    setShowInput(false);
  };

  const journeyIcons: Record<string, { icon: React.ElementType; bg: string; text: string }> = {
    code: { icon: Bell, bg: "bg-[#F3EFFF]", text: "text-[#5B3FFF]" },
    data: { icon: Sparkles, bg: "bg-[#EBF5FF]", text: "text-[#2563EB]" },
    chat: { icon: ChefHat, bg: "bg-[#FDF2F8]", text: "text-[#DB2777]" },
  };

  return (
    <section id="learning-journey" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Card: Your Learning Journey */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE6DF] shadow-2xs hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[11px] font-bold text-[#5B3FFF] uppercase tracking-wider block">
                  Progres Pembelajaran Anda
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#191B26]">
                  Your Learning Journey
                </h3>
              </div>
              <a
                href="#featured-courses"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FFF] hover:text-[#4B2FE6] transition"
              >
                <span>Lihat riwayat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Progress Bars Stack */}
            <div className="space-y-6">
              {journey.map((item) => {
                const conf = journeyIcons[item.iconType] || journeyIcons.code;
                const Icon = conf.icon;
                return (
                  <div key={item.id} className="flex items-center gap-4">
                    {/* Icon Squircle */}
                    <div
                      className={`w-11 h-11 rounded-xl ${conf.bg} ${conf.text} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>

                    {/* Progress Info */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-xs sm:text-sm text-[#191B26]">
                          {item.title}
                        </span>
                        <span className="font-bold text-xs text-[#191B26]">
                          {item.percentage}%
                        </span>
                      </div>

                      {/* Progress Bar Track */}
                      <div className="w-full h-2 rounded-full bg-[#F3EFFF] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${item.color} transition-all duration-700`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Card: Study Goals */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE6DF] shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[11px] font-bold text-[#5B3FFF] uppercase tracking-wider block">
                    Target Kompetensi Mandiri
                  </span>
                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#191B26]">
                    Study Goals
                  </h3>
                </div>
                <button
                  onClick={() => setShowInput(!showInput)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FFF] hover:text-[#4B2FE6] transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah target</span>
                </button>
              </div>

              {/* Add Goal Input Form */}
              {showInput && (
                <form onSubmit={handleAddGoal} className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={newGoalText}
                    onChange={(e) => setNewGoalText(e.target.value)}
                    placeholder="Contoh: Selesaikan modul Redis Caching..."
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#D5CBBA] focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#5B3FFF] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-[#4B2FE6]"
                  >
                    Simpan
                  </button>
                </form>
              )}

              {/* Checklist Items */}
              <div className="space-y-3.5">
                {goals.map((goal) => (
                  <div
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    {/* Circle Checkbox */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all shrink-0 ${
                        goal.completed
                          ? "bg-[#5B3FFF] text-white"
                          : "border-2 border-[#D5CBBA] group-hover:border-[#5B3FFF]"
                      }`}
                    >
                      {goal.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    <span
                      className={`text-xs sm:text-sm font-medium transition-colors ${
                        goal.completed
                          ? "line-through text-[#9AA5B6]"
                          : "text-[#191B26] group-hover:text-[#5B3FFF]"
                      }`}
                    >
                      {goal.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Bullseye Graphic Banner */}
            <div className="mt-6 pt-5 border-t border-[#F2EEE7] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F3EFFF] text-[#5B3FFF] flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <div className="font-bold text-xs text-[#191B26]">
                    Konsistensi Belajar Hospitelle
                  </div>
                  <div className="text-[11px] text-[#7A8699]">
                    Review tugas praktik &amp; role-play tuntas dalam &lt;24 jam SLA.
                  </div>
                </div>
              </div>

              <span className="text-xs font-bold text-[#5B3FFF] bg-[#F3EFFF] px-3 py-1 rounded-full">
                {goals.filter((g) => g.completed).length}/{goals.length} Selesai
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
