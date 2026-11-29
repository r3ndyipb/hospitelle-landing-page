"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Star,
  Users,
  Briefcase,
  ShieldCheck,
  Sparkles,
  Layers,
  ChevronDown,
  Building,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  LoginModal,
  TokenModal,
  RegisterModal,
  CourseDetailModal,
  SearchModal,
} from "@/components/Modals";
import { anvieoData, FeaturedCourse } from "@/lib/content";

interface LearningPathStep {
  stepNumber: number;
  code: string;
  title: string;
  level: "Dasar" | "Menengah" | "Mahir";
  duration: string;
  modulesCount: number;
  desc: string;
  skills: string[];
}

interface CareerLearningPath {
  id: string;
  category: string;
  title: string;
  roleTarget: string;
  duration: string;
  coursesCount: number;
  modulesCount: number;
  level: string;
  badge: string;
  accentColor: string;
  accentBg: string;
  heroImage: string;
  desc: string;
  outcomes: string[];
  steps: LearningPathStep[];
}

const LEARNING_PATHS: CareerLearningPath[] = [
  {
    id: "front-office-master",
    category: "Front Office",
    title: "Front Office Executive & Opera PMS Specialist",
    roleTarget: "Front Desk Agent ➔ Guest Relations Officer ➔ Night Auditor ➔ Front Office Manager",
    duration: "120 Jam Belajar",
    coursesCount: 4,
    modulesCount: 48,
    level: "Pemula ➔ Managerial",
    badge: "BNSP Klaster Kantor Depan · Opera Cloud",
    accentColor: "#5B3FFF",
    accentBg: "bg-[#F3EFFF]",
    heroImage: "/hero-front-office.jpg",
    desc: "Kuasai ekosistem kantor depan hotel bintang lima secara komprehensif — dari siklus tamu pre-arrival, check-in/out, operasional Opera PMS Cloud, penanganan tamu VIP diplomatik, mitigasi komplain HEARD, hingga prosedur Night Audit.",
    outcomes: [
      "Mengoperasikan Opera PMS Cloud & Cloudbeds dengan sertifikasi uji kompetensi",
      "Menguasai protokol penanganan tamu VVIP dan etiket komunikasi diplomatis",
      "Menyelesaikan Night Audit harian dan rekonsiliasi revenue kasir hotel",
      "Memimpin operasional shift Front Desk dengan standar hotel luxury",
    ],
    steps: [
      {
        stepNumber: 1,
        code: "HSP-FO-101",
        title: "Certified Front Desk & Guest Relations Associate",
        level: "Dasar",
        duration: "24 Jam",
        modulesCount: 12,
        desc: "Fondasi siklus tamu (pre-arrival, arrival, occupancy, departure), komunikasi front desk, grooming standar bintang lima, dan etiket penyambutan tamu internasional.",
        skills: ["Guest Cycle", "Check-in SOP", "Grooming Bintang 5", "English for Front Office"],
      },
      {
        stepNumber: 2,
        code: "HSP-PMS-102",
        title: "Opera PMS Cloud & Cloudbeds Property Operations",
        level: "Menengah",
        duration: "32 Jam",
        modulesCount: 14,
        desc: "Simulasi praktik sistem Property Management System: pembuatan reservasi, alokasi kamar, room routing, billing folio, split bill, dan kartu kunci RFID.",
        skills: ["Opera PMS Cloud", "Room Assignment", "Billing Folio", "Credit Card Pre-auth"],
      },
      {
        stepNumber: 3,
        code: "HSP-VIP-201",
        title: "VVIP Protocols, Concierge & Service Recovery Excellence",
        level: "Menengah",
        duration: "28 Jam",
        modulesCount: 10,
        desc: "Penanganan tamu VIP & selebriti, SOP Concierge & travel desk, mitigasi keluhan tamu metode HEARD/LAST, dan koordinasi cepat lintas departemen.",
        skills: ["HEARD Method", "VVIP Protocols", "Concierge Operations", "Cross-Dept Liaison"],
      },
      {
        stepNumber: 4,
        code: "HSP-FOM-301",
        title: "Night Audit, Revenue Reconciliation & FOM Leadership",
        level: "Mahir",
        duration: "36 Jam",
        modulesCount: 12,
        desc: "Proses audit malam, rollovers date, penutupan posting harian, manajemen roster staf, forecasting ketersediaan kamar, dan kepemimpinan Front Office Manager.",
        skills: ["Night Audit Roll", "Daily Revenue Report", "Shift Rostering", "Departmental P&L"],
      },
    ],
  },
  {
    id: "housekeeping-facility",
    category: "Housekeeping",
    title: "Executive Housekeeper & 5-Star Facility Master",
    roleTarget: "Room Attendant ➔ Floor Supervisor ➔ Linen & Laundry Supervisor ➔ Executive Housekeeper",
    duration: "105 Jam Belajar",
    coursesCount: 4,
    modulesCount: 42,
    level: "Pemula ➔ Managerial",
    badge: "BNSP Klaster Tata Graha · Zero Defect QC",
    accentColor: "#2563EB",
    accentBg: "bg-[#EBF5FF]",
    heroImage: "/hero-hospitality-bg.jpg",
    desc: "Pelajari seni dan sains tata graha hotel bintang lima: urutan pembersihan kamar berpresisi, bed-making turndown, pengelolaan bahan kimia MSDS aman, kontrol par stock linen, serta manajemen sanitasi publik.",
    outcomes: [
      "Menguasai teknik pembersihan 5-Star Sequence Cleaning & Bed-Making",
      "Mampu mengelola par stock linen dan alur kerja laundry komersial hotel",
      "Memimpin inspeksi kamar dengan standar Zero-Defect Quality Control",
      "Menyusun anggaran departemen Housekeeping dan procurement chemical/amenities",
    ],
    steps: [
      {
        stepNumber: 1,
        code: "HSP-HK-101",
        title: "5-Star Room Attendant & Sequence Cleaning Method",
        level: "Dasar",
        duration: "22 Jam",
        modulesCount: 10,
        desc: "Teknik urutan pembersihan kamar efisien, pembuatan ranjang rapi (bed-making & turndown service), pengaturan trolley kamar, dan sanitasi kamar mandi bintang 5.",
        skills: ["Sequence Cleaning", "Bed Making & Turndown", "Trolley Setup", "Bathroom Sanitizing"],
      },
      {
        stepNumber: 2,
        code: "HSP-CHM-102",
        title: "Chemical Safety MSDS, Machine & Par Stock Control",
        level: "Menengah",
        duration: "26 Jam",
        modulesCount: 10,
        desc: "Penanganan aman chemical pembersih berdasarkan lembar MSDS, pengoperasian mesin floor polisher/scrubber, serta inventaris linen dan amenities.",
        skills: ["MSDS Safety", "Floor Polisher Ops", "Linen Par Stock", "Amenities Inventory"],
      },
      {
        stepNumber: 3,
        code: "HSP-QC-201",
        title: "Zero-Defect Room Inspection & Public Area Maintenance",
        level: "Menengah",
        duration: "27 Jam",
        modulesCount: 10,
        desc: "Standar checklist inspeksi supervisor, pembersihan area publik (lobby, kolam renang, ballroom), prosedur Lost & Found, dan manajemen vendor pest control.",
        skills: ["Supervisor Checklist", "Public Area Care", "Lost & Found SOP", "Pest Control Audit"],
      },
      {
        stepNumber: 4,
        code: "HSP-EHK-301",
        title: "Housekeeping Budgeting, Vendor Management & Executive Leadership",
        level: "Mahir",
        duration: "30 Jam",
        modulesCount: 12,
        desc: "Penyusunan anggaran biaya operasional tata graha, negosiasi kontrak vendor laundry, rotasi jadwal ratusan room attendant, dan kepemimpinan EHK.",
        skills: ["Capex & Opex HK", "Vendor SLA", "Staff Roster Matrix", "Brand Audit Compliance"],
      },
    ],
  },
  {
    id: "fnb-barista-mixology",
    category: "F&B & Barista",
    title: "Food & Beverage Director & Specialty Barista Craft",
    roleTarget: "F&B Server ➔ Barista/Bartender ➔ Captain Resto ➔ Restaurant Manager ➔ F&B Director",
    duration: "140 Jam Belajar",
    coursesCount: 4,
    modulesCount: 56,
    level: "Pemula ➔ Managerial",
    badge: "BNSP F&B Service · SCA Barista Standard",
    accentColor: "#EA580C",
    accentBg: "bg-[#FFF7ED]",
    heroImage: "/hero-barista-cafe.jpg",
    desc: "Kuasai seni pelayanan makanan dan minuman berkelas dunia: fine dining table cover, etiket penyajian wine, ekstraksi espresso & latte art, mixology koktail klasik, operasional POS, dan strategi menu engineering.",
    outcomes: [
      "Menguasai tata hidang fine dining, tray carrying, dan etiket penyajian wine formal",
      "Mahir meracik kopi specialty, ekstraksi espresso presisi, dan pouring latte art",
      "Membuat koktail klasik dan mengoperasikan sistem POS restoran",
      "Menganalisis P&L F&B, food & beverage cost margin, dan upselling banquet",
    ],
    steps: [
      {
        stepNumber: 1,
        code: "HSP-FNB-101",
        title: "Fine Dining Etiquette, Banquet & Service Sequence",
        level: "Dasar",
        duration: "30 Jam",
        modulesCount: 12,
        desc: "Aturan table setting formal, urutan penyajian makanan (service sequence), teknik membawa tray 3 piring, dan etiket penyajian wine & champagne.",
        skills: ["Table Cover Etiquette", "Tray Carrying", "Wine Pouring SOP", "Banquet Clearance"],
      },
      {
        stepNumber: 2,
        code: "HSP-BAR-201",
        title: "Specialty Barista, Espresso Extraction & Latte Art",
        level: "Menengah",
        duration: "35 Jam",
        modulesCount: 15,
        desc: "Kalibrasi grinder biji kopi, ekstraksi espresso rasio 1:2, teknik frothing microfoam susu, pouring latte art (heart, rosetta, tulip), dan perawatan mesin espresso komersial.",
        skills: ["Espresso Calibration", "Milk Steaming", "Latte Art Pouring", "Machine Maintenance"],
      },
      {
        stepNumber: 3,
        code: "HSP-MIX-202",
        title: "Classic Mixology, Bar Setup & POS Restaurant Operations",
        level: "Menengah",
        duration: "35 Jam",
        modulesCount: 14,
        desc: "Racikan koktail klasik internasional (Martini, Negroni, Old Fashioned, Mojito), operasional bar stations, glassware pairing, dan sistem POS kasir resto.",
        skills: ["Classic Cocktails", "Bar Station Ops", "Glassware Pairing", "POS Billing System"],
      },
      {
        stepNumber: 4,
        code: "HSP-FBM-301",
        title: "F&B P&L Statement, Menu Engineering & Operational Leadership",
        level: "Mahir",
        duration: "40 Jam",
        modulesCount: 15,
        desc: "Analisis laporan laba rugi divisi F&B, penghitungan beverage cost, strategi menu engineering berbasis matriks Boston Consulting, dan kepemimpinan F&B Director.",
        skills: ["F&B Cost Control", "Menu Engineering", "Banquet B2B Sales", "Director Leadership"],
      },
    ],
  },
  {
    id: "culinary-arts-kitchen",
    category: "Culinary",
    title: "Executive Chef & Commercial Kitchen Brigade Mastery",
    roleTarget: "Commis Chef ➔ Demi Chef ➔ Chef de Partie (CDP) ➔ Sous Chef ➔ Executive Chef",
    duration: "160 Jam Belajar",
    coursesCount: 4,
    modulesCount: 64,
    level: "Pemula ➔ Executive",
    badge: "BNSP Pengolahan Makanan · HACCP Certified",
    accentColor: "#DB2777",
    accentBg: "bg-[#FDF2F8]",
    heroImage: "/hero-fb-chef.jpg",
    desc: "Kembangkan kompetensi kuliner dapur komersial berstandar bintang lima: teknik pisau presisi, 5 Mother Sauces Prancis, pemanggangan pastry bakery, manajemen cold/hot kitchen, serta audit keamanan pangan HACCP.",
    outcomes: [
      "Menguasai teknik potongan pisau profesional dan pembuatan 5 Mother Sauces",
      "Menerapkan audit keamanan pangan HACCP dan sanitasi dapur komersial",
      "Memimpin operasional lini hot kitchen & banquet kitchen ratusan porsi",
      "Mengontrol food cost, standard recipe yield, dan limbah dapur (kitchen waste)",
    ],
    steps: [
      {
        stepNumber: 1,
        code: "HSP-CUL-101",
        title: "Knife Skills, 5 Mother Sauces & Classic Culinary Foundation",
        level: "Dasar",
        duration: "38 Jam",
        modulesCount: 16,
        desc: "Teknik memegang dan merawat pisau dapur, jenis potongan sayur (julienne, brunoise, mirepoix), pembuatan stock kaldu jernih, dan 5 Mother Sauces klasik.",
        skills: ["Precision Knife Cuts", "Stocks & Broths", "5 Mother Sauces", "Mise en Place"],
      },
      {
        stepNumber: 2,
        code: "HSP-HAC-102",
        title: "HACCP Food Safety, CCP Critical Control & Kitchen Sanitation",
        level: "Dasar",
        duration: "32 Jam",
        modulesCount: 12,
        desc: "Protokol pencegahan kontaminasi silang, suhu bahaya makanan (danger zone 5-60°C), titik kendali kritis CCP, penanganan daging & seafood segar, dan sertifikasi HACCP.",
        skills: ["HACCP 7 Principles", "Danger Zone Temp", "Cross Contamination", "Storage FIFO"],
      },
      {
        stepNumber: 3,
        code: "HSP-CDP-201",
        title: "Hot Kitchen, Pastry Bakery & Section Mastery (CDP Level)",
        level: "Menengah",
        duration: "45 Jam",
        modulesCount: 18,
        desc: "Manajemen stasiun kerja Chef de Partie: teknik sous-vide, roasting daging presisi, plating artistik modern, hingga pembuatan ragi artisanal bread & french pastry.",
        skills: ["Sous-vide Cooking", "Meat Roasting Temp", "Artistic Plating", "French Pastry Dough"],
      },
      {
        stepNumber: 4,
        code: "HSP-EXC-301",
        title: "Food Costing, Kitchen Waste Control & Executive Chef Leadership",
        level: "Mahir",
        duration: "45 Jam",
        modulesCount: 18,
        desc: "Penetapan harga menu per porsi (cost per plate), pengelolaan limbah organik dapur, standard recipe card (SRC), negosiasi suplier bahan, dan kepemimpinan Executive Chef.",
        skills: ["Cost per Portion", "Yield Percentage", "Zero-Waste Kitchen", "Chef Leadership"],
      },
    ],
  },
  {
    id: "revenue-general-management",
    category: "Revenue & GM",
    title: "Hotel Revenue Strategist & General Manager Leadership",
    roleTarget: "Sales Executive ➔ Revenue Analyst ➔ Director of Sales & Marketing ➔ General Manager",
    duration: "110 Jam Belajar",
    coursesCount: 4,
    modulesCount: 38,
    level: "Menengah ➔ Executive",
    badge: "BNSP Manajemen Akomodasi · CHIA Standard",
    accentColor: "#16A34A",
    accentBg: "bg-[#F0FDF4]",
    heroImage: "/hero-hospitality-bg.jpg",
    desc: "Kembangkan keahlian strategis manajemen bisnis perhotelan: maksimalkan RevPAR dan ADR, dynamic pricing berbasis AI, optimasi kanal distribusi OTA, kontrak korporat B2B, laporan keuangan P&L, hingga kepemimpinan General Manager.",
    outcomes: [
      "Menganalisis matriks kinerja RevPAR, ADR, Occupancy, dan TrevPAR secara tajam",
      "Mengatur strategi harga dinamis (dynamic pricing) pada extranet Agoda/Booking.com/Traveloka",
      "Memimpin negosiasi kontrak korporat B2B, group RFP, dan paket MICE ratusan juta",
      "Menyusun laporan laba rugi (P&L) komprehensif dan presentasi kepada dewan pemilik hotel (owner)",
    ],
    steps: [
      {
        stepNumber: 1,
        code: "HSP-REV-101",
        title: "RevPAR, ADR, Dynamic Pricing & Yield Management",
        level: "Menengah",
        duration: "26 Jam",
        modulesCount: 10,
        desc: "Prinsip dasar yield management, elastisitas harga permintaan kamar, benchmark comp-set STR Report, dan formulasi tarif kamar optimal berdasarkan musim.",
        skills: ["RevPAR Calculation", "Comp-set Benchmarking", "STR Report Analysis", "Yield Strategy"],
      },
      {
        stepNumber: 2,
        code: "HSP-OTA-102",
        title: "Channel Management, OTA Extranet & Direct Booking Strategy",
        level: "Menengah",
        duration: "28 Jam",
        modulesCount: 10,
        desc: "Integrasi channel manager (Siteminder/RateGain), optimasi algoritma OTA, penanganan rate parity, dan strategi kampanye website direct booking bebas komisi.",
        skills: ["Channel Manager", "OTA Extranet Ops", "Rate Parity Control", "Direct Booking Funnel"],
      },
      {
        stepNumber: 3,
        code: "HSP-MKT-201",
        title: "B2B Corporate Contract, Group RFP & Wedding MICE Sales",
        level: "Menengah",
        duration: "26 Jam",
        modulesCount: 8,
        desc: "Prospek klien korporat multinasional & instansi pemerintah, kalkulasi paket wedding & banquet minimum spending, negosiasi contract rate tahunan, dan CRM perhotelan.",
        skills: ["B2B RFP Proposal", "Banquet Min Spending", "Corporate Contract", "Sales CRM Ops"],
      },
      {
        stepNumber: 4,
        code: "HSP-GM-301",
        title: "Hotel P&L Statement, Owner Relations & General Manager Strategy",
        level: "Mahir",
        duration: "30 Jam",
        modulesCount: 10,
        desc: "Struktur laporan keuangan Uniform System of Accounts for the Lodging Industry (USALI), perhitungan GOPAR, manajemen relasi pemilik properti, dan kepemimpinan GM.",
        skills: ["USALI Accounting", "GOPAR Maximization", "Owner Communication", "General Manager Leadership"],
      },
    ],
  },
];

const CATEGORIES = [
  "Semua Jalur",
  "Front Office",
  "Housekeeping",
  "F&B & Barista",
  "Culinary",
  "Revenue & GM",
];

export default function LearningPathPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua Jalur");
  const [expandedPath, setExpandedPath] = useState<string | null>("front-office-master");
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

  const filteredPaths =
    selectedCategory === "Semua Jalur"
      ? LEARNING_PATHS
      : LEARNING_PATHS.filter((p) => p.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedPath((prev) => (prev === id ? null : id));
  };

  const handleStartPath = (path: CareerLearningPath) => {
    setSignUpOpen(true);
    showToast(`Memulai pendaftaran jalur: ${path.title}`);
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

      {/* Top Navbar */}
      <Navbar
        onSignUpClick={() => setSignUpOpen(true)}
        onTokenClick={() => setTokenOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />

      <main className="flex-1 pt-24 sm:pt-28 pb-16 md:pb-24">
        {/* Breadcrumbs Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-[#7A8699]">
            <Link href="/" className="hover:text-[#1E5086] transition font-medium">
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#191B26] font-medium">Learning Path</span>
          </div>
        </div>

        {/* Page Header Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pb-14">
          <div className="max-w-3xl">
            {/* Eyebrow dengan model garis standar Hospitelle */}
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
              <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                JALUR KARIER PROFESIONAL PERHOTELAN
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D1E36] tracking-tight leading-[1.15]">
              Learning Path Berstandar Industri Global
            </h1>
            <p className="text-sm sm:text-base text-[#5A6474] mt-3.5 leading-relaxed font-normal">
              Kurikulum terstruktur berbasis kompetensi BNSP Pariwisata &amp; ASEAN ACCSTP. Pelajari keahlian perhotelan dari nol hingga tingkat managerial dengan simulasi sistem nyata (Opera PMS Cloud, Food Safety HACCP, dan Strategi Revenue Management).
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-[#EAE6DF]">
              <div className="bg-white rounded-2xl p-3.5 border border-[#EAE6DF] shadow-2xs">
                <div className="text-2xl font-serif font-bold text-[#0D1E36]">5+</div>
                <div className="text-xs font-semibold text-[#7A8699] mt-0.5">Jalur Karier Utama</div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 border border-[#EAE6DF] shadow-2xs">
                <div className="text-2xl font-serif font-bold text-[#0D1E36]">320+</div>
                <div className="text-xs font-semibold text-[#7A8699] mt-0.5">Modul &amp; Simulasi SOP</div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 border border-[#EAE6DF] shadow-2xs">
                <div className="text-2xl font-serif font-bold text-[#0D1E36]">BNSP</div>
                <div className="text-xs font-semibold text-[#7A8699] mt-0.5">Standar &amp; ACCSTP</div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 border border-[#EAE6DF] shadow-2xs">
                <div className="text-2xl font-serif font-bold text-[#0D1E36]">120+</div>
                <div className="text-xs font-semibold text-[#7A8699] mt-0.5">Mitra Hotel Bintang 5</div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filters Bar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition shrink-0 ${
                    isActive
                      ? "bg-[#0D1E36] text-white shadow-md"
                      : "bg-white text-[#4A5568] hover:bg-[#EAE6DF]/60 border border-[#EAE6DF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Learning Paths List */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {filteredPaths.map((path) => {
            const isExpanded = expandedPath === path.id;

            return (
              <div
                key={path.id}
                className="bg-white rounded-3xl border border-[#EAE6DF] shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                {/* Path Card Header Summary */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="flex-1">
                      {/* Department Tag & BNSP Badge */}
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span
                          className={`text-xs font-bold px-3 py-1 rounded-full ${path.accentBg}`}
                          style={{ color: path.accentColor }}
                        >
                          {path.category}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{path.badge}</span>
                        </span>
                      </div>

                      {/* Path Title & Description */}
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1E36] mb-2.5">
                        {path.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5A6474] leading-relaxed max-w-3xl mb-4 font-normal">
                        {path.desc}
                      </p>

                      {/* Career Target Route */}
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#1E5086] bg-[#EBF2F8]/70 px-3.5 py-2 rounded-xl border border-[#D5E3EF] max-w-fit mb-5">
                        <Briefcase className="w-3.5 h-3.5 text-[#1E5086] shrink-0" />
                        <span>Jenjang Karier: {path.roleTarget}</span>
                      </div>

                      {/* Key Metric Badges */}
                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#7A8699]">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#5B3FFF]" />
                          <span>{path.duration}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#5B3FFF]" />
                          <span>{path.coursesCount} Kursus Bertahap</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#5B3FFF]" />
                          <span>{path.modulesCount} Modul &amp; Uji Praktik</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5 text-amber-600 font-semibold">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          <span>Sertifikat Terverifikasi</span>
                        </span>
                      </div>
                    </div>

                    {/* Action CTA & Toggle Preview */}
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:w-64">
                      <button
                        onClick={() => handleStartPath(path)}
                        className="w-full py-3.5 px-6 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <span>Mulai Jalur Belajar</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => toggleExpand(path.id)}
                        className="w-full py-2.5 px-4 rounded-full bg-white hover:bg-[#F3EFE8] text-[#191B26] text-xs font-bold border border-[#EAE6DF] transition flex items-center justify-center gap-1.5"
                      >
                        <span>{isExpanded ? "Tutup Silabus Kurikulum" : "Lihat 4 Langkah Kurikulum"}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Collapsible Detailed Step-by-Step Curriculum */}
                {isExpanded && (
                  <div className="border-t border-[#EAE6DF] bg-[#FBF8F4]/80 p-6 sm:p-8 animate-in fade-in duration-200">
                    <div className="mb-6">
                      <h3 className="font-serif text-lg font-bold text-[#0D1E36] mb-1">
                        Tahapan Pembelajaran Terstruktur ({path.coursesCount} Kursus Berurutan)
                      </h3>
                      <p className="text-xs text-[#7A8699]">
                        Selesaikan kursus sesuai urutan untuk membangun portofolio keahlian dan lulus evaluasi sertifikasi industri.
                      </p>
                    </div>

                    {/* Step Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {path.steps.map((st) => (
                        <div
                          key={st.code}
                          className="bg-white rounded-2xl p-5 border border-[#EAE6DF] shadow-2xs relative flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[11px] font-bold text-[#5B3FFF] bg-[#F3EFFF] px-2.5 py-0.5 rounded-md">
                                Tahap {st.stepNumber} · {st.code}
                              </span>
                              <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">
                                Tingkat: {st.level}
                              </span>
                            </div>

                            <h4 className="font-serif font-bold text-sm sm:text-base text-[#191B26] mb-1.5 leading-snug">
                              {st.title}
                            </h4>

                            <p className="text-xs text-[#5A6474] leading-relaxed mb-3">
                              {st.desc}
                            </p>
                          </div>

                          <div>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {st.skills.map((sk) => (
                                <span
                                  key={sk}
                                  className="text-[10px] font-semibold text-[#4A5568] bg-[#F3EFE8] px-2 py-0.5 rounded"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-[#EAE6DF]/70 text-[11px] text-[#7A8699]">
                              <span>{st.modulesCount} Modul Video &amp; Praktik</span>
                              <span>Estimasi: {st.duration}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Competencies Gained */}
                    <div className="bg-white rounded-2xl p-5 border border-[#EAE6DF]">
                      <h4 className="text-xs font-bold text-[#0D1E36] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#5B3FFF]" />
                        <span>Kompetensi Akhir Lulusan Jalur Ini:</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A5568]">
                        {path.outcomes.map((out, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Why Learning Path Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EAE6DF] shadow-sm">
            <div className="max-w-2xl mb-8">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-8 sm:w-10 h-[2.5px] bg-[#0D1E36] rounded-full shrink-0"></span>
                <span className="text-xs sm:text-[13px] font-bold text-[#0D1E36] tracking-[0.2em] uppercase font-sans">
                  KEUNGGULAN LEARNING PATH
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D1E36]">
                Mengapa Belajar Melalui Learning Path?
              </h2>
              <p className="text-xs sm:text-sm text-[#5A6474] mt-2">
                Dirancang langsung oleh dewan pengajar praktisi General Manager &amp; Head of Department hotelier bintang lima agar Anda siap bekerja tanpa jeda adaptasi.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-5 rounded-2xl bg-[#FBF8F4] border border-[#EAE6DF]">
                <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] text-[#5B3FFF] flex items-center justify-center font-bold text-sm mb-3">
                  01
                </div>
                <h4 className="font-serif font-bold text-base text-[#191B26] mb-1">
                  Kurikulum Terarah
                </h4>
                <p className="text-xs text-[#5A6474] leading-relaxed">
                  Tidak perlu bingung memilih modul. Urutan belajar disusun sistematis dari teori fundamental hingga simulasi sistem hotel nyata.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FBF8F4] border border-[#EAE6DF]">
                <div className="w-10 h-10 rounded-xl bg-[#EBF5FF] text-[#2563EB] flex items-center justify-center font-bold text-sm mb-3">
                  02
                </div>
                <h4 className="font-serif font-bold text-base text-[#191B26] mb-1">
                  Simulasi Opera PMS
                </h4>
                <p className="text-xs text-[#5A6474] leading-relaxed">
                  Latihan langsung dengan simulasi perangkat lunak standar hotel global (PMS, Cloudbeds, POS F&amp;B, dan audit HACCP dapur).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FBF8F4] border border-[#EAE6DF]">
                <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#EA580C] flex items-center justify-center font-bold text-sm mb-3">
                  03
                </div>
                <h4 className="font-serif font-bold text-base text-[#191B26] mb-1">
                  Feedback Praktisi &lt;12 Jam
                </h4>
                <p className="text-xs text-[#5A6474] leading-relaxed">
                  Tiap proyek akhir dan tugas praktik dinilai secara rinci baris per baris oleh tim instruktur praktisi hotelier aktif.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FBF8F4] border border-[#EAE6DF]">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center font-bold text-sm mb-3">
                  04
                </div>
                <h4 className="font-serif font-bold text-base text-[#191B26] mb-1">
                  Penyaluran Kerja Mitra
                </h4>
                <p className="text-xs text-[#5A6474] leading-relaxed">
                  Lulusan terverifikasi direkomendasikan langsung ke jaringan 120+ hotel bintang 5, resort luxury, dan operator kapal pesiar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ready to Start CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="rounded-3xl bg-gradient-to-br from-[#191B26] via-[#212435] to-[#12141F] text-white p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-2">
                Bingung Memilih Jalur Karier yang Tepat?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                Konsultasikan latar belakang pendidikan dan aspirasi karier Anda bersama tim penasihat akademik Hospitelle secara gratis.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => setSignUpOpen(true)}
                className="px-6 py-3.5 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold shadow-md transition"
              >
                Daftar &amp; Konsultasi Gratis
              </button>
              <Link
                href="/"
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer
        onLoginClick={() => setLoginOpen(true)}
        onTokenClick={() => setTokenOpen(true)}
      />

      {/* Modals */}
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

      {selectedCourse && (
        <CourseDetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onEnroll={(c) => {
            setSelectedCourse(null);
            showToast(`Berhasil mendaftar di kelas: ${c.title}!`);
          }}
        />
      )}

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
