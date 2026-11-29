"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  X,
  CheckCircle,
  Send,
  Ticket,
  LogIn,
  Lock,
  Sparkles,
  BookOpen,
  Search,
  Compass,
  ArrowRight,
  Clock,
  Star,
  Layers,
} from "lucide-react";
import { FeaturedCourse, anvieoData } from "@/lib/content";

// Login Modal
export function LoginModal({
  isOpen,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (name: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(email.split("@")[0] || "Learner");
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#F3EFFF] text-[#5B3FFF] flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="font-serif font-black text-2xl text-[#191B26] mb-1">
            Log in to Education
          </h3>
          <p className="text-xs text-[#7A8699]">
            Access your courses, dashboard progress, and study goals.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#191B26] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D5CBBA] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#191B26] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D5CBBA] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition disabled:opacity-60"
          >
            {loading ? (
              <span>Logging in...</span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Log in to Account</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#EAE2D2] text-center text-xs text-[#7A8699]">
          Don&apos;t have an account?{" "}
          <span className="font-bold text-[#5B3FFF] cursor-pointer hover:underline">
            Sign up for free
          </span>
        </div>
      </div>
    </div>
  );
}

// Token Activation Modal
export function TokenModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [tokenInput, setTokenInput] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim()) return;
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setTokenInput("");
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF8EB] text-[#F5A623] flex items-center justify-center mx-auto mb-3">
            <Ticket className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="font-serif font-black text-2xl text-[#191B26] mb-1">
            Activate Study Token
          </h3>
          <p className="text-xs text-[#7A8699]">
            Enter your voucher code or corporate sponsorship voucher.
          </p>
        </div>

        {success ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-[#191B26] mb-1">
              Token Activated Successfully!
            </h4>
            <p className="text-xs text-[#7A8699]">
              Your course access and instructor reviews have been unlocked.
            </p>
          </div>
        ) : (
          <form onSubmit={handleActivate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#191B26] mb-1">
                Token Code
              </label>
              <input
                type="text"
                required
                placeholder="e.g. ANV-VOUCHER-2026"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D5CBBA] bg-white text-sm font-mono tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Activate Now</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// Course Syllabus Detail Modal
export function CourseDetailModal({
  course,
  onClose,
  onEnroll,
}: {
  course: FeaturedCourse | null;
  onClose: () => void;
  onEnroll: (course: FeaturedCourse) => void;
}) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFFF] text-[#5B3FFF] text-xs font-bold mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{course.category} • Instructor: {course.instructor}</span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#191B26] mb-2 leading-tight">
          {course.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#5A6474] leading-relaxed mb-6">
          {course.desc}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-white border border-[#EAE6DF] text-xs mb-6">
          <div>
            <span className="text-[#7A8699] block text-[10px] uppercase font-bold">
              Level
            </span>
            <span className="font-semibold text-[#191B26]">{course.level}</span>
          </div>
          <div>
            <span className="text-[#7A8699] block text-[10px] uppercase font-bold">
              Duration
            </span>
            <span className="font-semibold text-[#191B26]">{course.duration}</span>
          </div>
          <div>
            <span className="text-[#7A8699] block text-[10px] uppercase font-bold">
              Rating
            </span>
            <span className="font-semibold text-[#191B26]">★ {course.rating} ({course.reviewsCount})</span>
          </div>
        </div>

        {/* Syllabus Modules */}
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#191B26] mb-3">
          Course Syllabus:
        </h4>

        <ul className="space-y-2 mb-6">
          {course.syllabus.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs text-[#2D3E53] p-2.5 rounded-xl bg-white border border-[#EAE6DF]"
            >
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2 border-t border-[#EAE6DF]">
          <button
            onClick={() => {
              onClose();
              onEnroll(course);
            }}
            className="flex-1 py-3 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold shadow transition"
          >
            Start Course — {course.price}
          </button>
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-full border border-[#D5CBBA] text-xs font-bold text-[#191B26] hover:bg-white transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Registration / Sign Up Modal
export function RegisterModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <span className="text-[11px] font-bold tracking-widest text-[#5B3FFF] uppercase">
            Create Free Account
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#191B26]">
            Start Your Learning Journey
          </h3>
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-xl font-bold text-[#191B26] mb-1">
              Welcome aboard, {name || "Learner"}!
            </h4>
            <p className="text-xs text-[#7A8699]">
              Your account has been created. Check your inbox to verify your email.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#191B26] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D5CBBA] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#191B26] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D5CBBA] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#5B3FFF]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <span>Sign Up for Free</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// Search Modal
export function SearchModal({
  isOpen,
  onClose,
  onSelectCourse,
  onSelectCategory,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelectCourse?: (course: FeaturedCourse) => void;
  onSelectCategory?: (categoryId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"semua" | "kelas" | "kategori">("semua");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const courses = anvieoData.featuredCourses;
  const categories = anvieoData.categories;

  const popularKeywords = [
    "Opera PMS",
    "Housekeeping",
    "Barista & Latte Art",
    "Food Safety HACCP",
    "Front Office",
    "RevPAR & Revenue",
    "Cruise Ship",
  ];

  const trimmed = query.trim().toLowerCase();

  const filteredCourses = trimmed
    ? courses.filter(
        (c) =>
          c.title.toLowerCase().includes(trimmed) ||
          c.category.toLowerCase().includes(trimmed) ||
          c.instructor.toLowerCase().includes(trimmed) ||
          c.skills.some((s) => s.toLowerCase().includes(trimmed)) ||
          c.syllabus.some((s) => s.toLowerCase().includes(trimmed))
      )
    : [];

  const filteredCategories = trimmed
    ? categories.filter(
        (cat) =>
          cat.name.toLowerCase().includes(trimmed) ||
          cat.desc.toLowerCase().includes(trimmed)
      )
    : [];

  const hasResults = filteredCourses.length > 0 || filteredCategories.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FBF8F4] text-[#191B26] rounded-3xl overflow-hidden shadow-2xl border border-[#E0D6C3] flex flex-col max-h-[82vh]">
        {/* Search Header Input */}
        <div className="p-4 sm:p-5 border-b border-[#EAE6DF] bg-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F3EFFF] text-[#5B3FFF] flex items-center justify-center shrink-0">
            <Search className="w-5 h-5 stroke-[2.2]" />
          </div>

          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kelas, silabus, instruktur, topik Opera PMS, HACCP..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#191B26] placeholder-[#7A8699] focus:outline-none font-medium"
          />

          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1.5 rounded-full text-[#7A8699] hover:text-[#191B26] hover:bg-black/5 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-[#F3EFE8] text-[11px] font-bold text-[#7A8699] hover:text-[#191B26] transition flex items-center gap-1 shrink-0"
          >
            <span>ESC</span>
          </button>
        </div>

        {/* Filter Tabs if query exists */}
        {query && (
          <div className="px-5 py-2.5 bg-[#FAF6EE] border-b border-[#EAE6DF] flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveFilter("semua")}
              className={`px-3 py-1 rounded-full font-semibold transition ${
                activeFilter === "semua"
                  ? "bg-[#0D1E36] text-white"
                  : "bg-white text-[#4A5568] border border-[#EAE6DF]"
              }`}
            >
              Semua ({filteredCourses.length + filteredCategories.length})
            </button>
            <button
              onClick={() => setActiveFilter("kelas")}
              className={`px-3 py-1 rounded-full font-semibold transition ${
                activeFilter === "kelas"
                  ? "bg-[#0D1E36] text-white"
                  : "bg-white text-[#4A5568] border border-[#EAE6DF]"
              }`}
            >
              Kelas ({filteredCourses.length})
            </button>
            <button
              onClick={() => setActiveFilter("kategori")}
              className={`px-3 py-1 rounded-full font-semibold transition ${
                activeFilter === "kategori"
                  ? "bg-[#0D1E36] text-white"
                  : "bg-white text-[#4A5568] border border-[#EAE6DF]"
              }`}
            >
              Kategori ({filteredCategories.length})
            </button>
          </div>
        )}

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Default state when empty */}
          {!query && (
            <div>
              <div className="text-xs font-bold text-[#7A8699] uppercase tracking-wider mb-3">
                Topik Populer di Hospitelle
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {popularKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setQuery(kw)}
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#EBF2F8] hover:text-[#1E5086] hover:border-[#1E5086]/30 text-xs font-semibold text-[#4A5568] border border-[#EAE6DF] transition flex items-center gap-1.5"
                  >
                    <Search className="w-3 h-3 text-[#7A8699]" />
                    <span>{kw}</span>
                  </button>
                ))}
              </div>

              <div className="text-xs font-bold text-[#7A8699] uppercase tracking-wider mb-3">
                Jelajahi Jalur Pembelajaran
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/learning-path"
                  onClick={onClose}
                  className="p-3.5 rounded-2xl bg-white border border-[#EAE6DF] hover:border-[#1E5086]/30 hover:shadow-xs transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EBF2F8] text-[#1E5086] flex items-center justify-center shrink-0">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-[#191B26] group-hover:text-[#1E5086] transition">
                        Career Learning Paths
                      </div>
                      <div className="text-[11px] text-[#7A8699]">
                        Jalur karier bersertifikasi BNSP
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#7A8699] group-hover:text-[#1E5086] group-hover:translate-x-0.5 transition" />
                </a>

                <a
                  href="/#bootcamp"
                  onClick={onClose}
                  className="p-3.5 rounded-2xl bg-white border border-[#EAE6DF] hover:border-[#5B3FFF]/40 hover:shadow-xs transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EBF5FF] text-[#2563EB] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-[#191B26] group-hover:text-[#2563EB] transition">
                        Bootcamp Akselerasi
                      </div>
                      <div className="text-[11px] text-[#7A8699]">
                        Jaminan interview hotel bintang 5
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#7A8699] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition" />
                </a>
              </div>
            </div>
          )}

          {/* Results State */}
          {query && !hasResults && (
            <div className="text-center py-10">
              <div className="w-12 h-12 rounded-2xl bg-black/5 text-[#7A8699] flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 stroke-[1.8]" />
              </div>
              <h4 className="font-serif font-bold text-base text-[#191B26] mb-1">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;
              </h4>
              <p className="text-xs text-[#7A8699] max-w-sm mx-auto">
                Coba gunakan kata kunci lain seperti Opera PMS, Housekeeping, Barista, F&amp;B, atau HACCP.
              </p>
            </div>
          )}

          {/* Filtered Courses List */}
          {query && (activeFilter === "semua" || activeFilter === "kelas") && filteredCourses.length > 0 && (
            <div>
              <div className="text-xs font-bold text-[#7A8699] uppercase tracking-wider mb-2.5 flex items-center justify-between">
                <span>Kelas Unggulan ({filteredCourses.length})</span>
              </div>
              <div className="space-y-2.5">
                {filteredCourses.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onClose();
                      onSelectCourse?.(c);
                    }}
                    className="w-full p-3 rounded-2xl bg-white border border-[#EAE6DF] hover:border-[#5B3FFF]/40 hover:shadow-xs transition text-left flex items-start gap-3 group"
                  >
                    <div className="w-16 h-12 rounded-xl bg-[#0D1E36] overflow-hidden shrink-0 relative">
                      <Image
                        src={c.thumbnail}
                        alt={c.title}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold text-[#5B3FFF] bg-[#F3EFFF] px-2 py-0.5 rounded">
                          {c.disciplineTag}
                        </span>
                        <span className="text-[10px] font-semibold text-[#7A8699]">
                          {c.code}
                        </span>
                      </div>
                      <h5 className="font-serif font-bold text-xs sm:text-sm text-[#191B26] group-hover:text-[#5B3FFF] transition truncate leading-snug">
                        {c.title}
                      </h5>
                      <div className="flex items-center gap-3 text-[11px] text-[#7A8699] mt-1">
                        <span>{c.instructor}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-amber-600 font-semibold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{c.rating}</span>
                        </span>
                        <span>•</span>
                        <span className="font-bold text-[#0D1E36]">{c.price}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#7A8699] group-hover:text-[#5B3FFF] group-hover:translate-x-0.5 transition shrink-0 mt-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Categories List */}
          {query && (activeFilter === "semua" || activeFilter === "kategori") && filteredCategories.length > 0 && (
            <div>
              <div className="text-xs font-bold text-[#7A8699] uppercase tracking-wider mb-2.5">
                Kategori &amp; Jalur ({filteredCategories.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onClose();
                      onSelectCategory?.(cat.id);
                      const el = document.getElementById("categories");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="p-3 rounded-2xl bg-white border border-[#EAE6DF] hover:border-[#5B3FFF]/40 hover:shadow-xs transition text-left flex items-start gap-3 group"
                  >
                    <div className={`w-8 h-8 rounded-xl ${cat.bgColor} ${cat.textColor} flex items-center justify-center shrink-0`}>
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-[#191B26] group-hover:text-[#5B3FFF] transition truncate">
                        {cat.name}
                      </div>
                      <div className="text-[11px] text-[#7A8699] truncate">
                        {cat.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
