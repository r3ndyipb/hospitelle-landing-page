"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MentorshipSection } from "@/components/MentorshipSection";
import { PopularCategories } from "@/components/PopularCategories";
import { FeaturedCourses } from "@/components/FeaturedCourses";
import { BootcampSection } from "@/components/BootcampSection";
import { ArticlesSection } from "@/components/ArticlesSection";
import { HiringPartnersSection } from "@/components/HiringPartnersSection";
import { Footer } from "@/components/Footer";
import {
  LoginModal,
  TokenModal,
  RegisterModal,
  CourseDetailModal,
  SearchModal,
} from "@/components/Modals";
import { FeaturedCourse, BootcampItem } from "@/lib/content";

export default function LandingPage() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [tokenOpen, setTokenOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<FeaturedCourse | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSelectBootcamp = (bootcamp: BootcampItem) => {
    setSignUpOpen(true);
    showToast(`Mendaftar untuk ${bootcamp.title} (${bootcamp.batch})`);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FBF8F4] overflow-x-clip selection:bg-[#5B3FFF]/20 selection:text-[#5B3FFF]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#191B26] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-top-4 duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar with Hospitelle Branding & Previous Menus */}
      <Navbar
        onSignUpClick={() => setSignUpOpen(true)}
        onTokenClick={() => setTokenOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section: Master Hospitality with Excellence */}
        <HeroSection
          onWatchIntro={() => {
            const el = document.getElementById("featured-courses");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          onExploreCourses={() => {
            const el = document.getElementById("featured-courses");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Section Bawah Hero: Gambar di Kiri, Tulisan di Kanan (Interactive Online Mentorship) */}
        <MentorshipSection
          onStartLearning={() => {
            const el = document.getElementById("featured-courses");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          onConsultationClick={() => setSignUpOpen(true)}
        />

        {/* 1. Featured Courses (Kelas Pilihan & Standar Bintang Lima - Slider Loop) */}
        <FeaturedCourses
          onSelectCourse={(course) => {
            setSelectedCourse(course);
            showToast(`Membuka kurikulum silabus: ${course.title}`);
          }}
        />

        {/* 2. Popular Categories (Kurikulum Standar Industri Perhotelan Global) */}
        <div id="learning-paths">
          <PopularCategories
            onSelectCategory={(catId) => {
              const el = document.getElementById("featured-courses");
              el?.scrollIntoView({ behavior: "smooth" });
              showToast(`Menampilkan kelas untuk kategori: ${catId}`);
            }}
          />
        </div>

        {/* 3. Program Bootcamp Intensif & Sertifikasi */}
        <div id="program">
          <BootcampSection onSelectBootcamp={handleSelectBootcamp} />
        </div>

        {/* 6. Warta Industri, Riset Regulasi & Case Study */}
        <ArticlesSection />

        {/* 8. 850+ Hiring Partners Network & Corporate Training */}
        <HiringPartnersSection
          onCorporateClick={() => {
            setSignUpOpen(true);
            showToast("Tim Enterprise Anvieo akan menghubungi Anda dalam 1x24 jam.");
          }}
        />
      </main>

      {/* Footer Lengkap */}
      <Footer
        onLoginClick={() => setLoginOpen(true)}
        onTokenClick={() => setTokenOpen(true)}
      />

      {/* Interactive Modals */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={(name) => showToast(`Selamat datang kembali, ${name}!`)}
      />
      <RegisterModal
        isOpen={signUpOpen}
        onClose={() => setSignUpOpen(false)}
      />
      <TokenModal
        isOpen={tokenOpen}
        onClose={() => setTokenOpen(false)}
      />
      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={(c) => {
          setSelectedCourse(null);
          showToast(`Berhasil mendaftar di kelas: ${c.title}!`);
        }}
      />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onSelectCategory={(catId) => {
          showToast(`Membuka kategori: ${catId}`);
        }}
      />
    </div>
  );
}
