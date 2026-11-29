// Content & Data for HOSPITELLE ACADEMY — Hospitality Learning Management System

export interface CategoryItem {
  id: string;
  name: string;
  desc: string;
  iconName: string;
  bgColor: string;
  textColor: string;
  count: string;
}

export interface FeaturedCourse {
  id: string;
  code: string;
  title: string;
  category: string;
  discipline: string;
  disciplineTag: string;
  instructor: string;
  thumbnail: string;
  duration: string;
  rating: number;
  reviewsCount: string;
  level: string;
  price: string;
  desc: string;
  skills: string[];
  syllabus: string[];
}

export interface ProgressItem {
  id: string;
  title: string;
  category: string;
  percentage: number;
  color: string;
  iconType: "code" | "data" | "chat" | string;
}

export interface StudyGoal {
  id: string;
  text: string;
  completed: boolean;
}

export interface BootcampItem {
  id: string;
  batch: string;
  disciplineBadge: string;
  quota: string;
  title: string;
  desc: string;
  duration: string;
  mode: string;
  accentColor: string;
  accentBg: string;
  highlights: string[];
  image?: string;
}

export interface AlumniItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  company: string;
  course: string;
  salaryJump: string;
  timeToHired: string;
  image: string;
  headline: string;
  quote: string;
  keySkills: string[];
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryColor: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  authorInitial: string;
  excerpt: string;
  image: string;
}

export const anvieoData = {
  brand: {
    title: "HOSPITELLE",
    sub: "ACADEMY",
    tagline: "Professional Hospitality Learning & Career Acceleration",
    company: "PT HOSPITELLE INTERNASIONAL INDONESIA",
    address:
      "Hospitelle Center, Menara Bintang Lt. 12, Jl. H. R. Rasuna Said, Kuningan, Jakarta Selatan 12920",
    phone: "+62 21 5290 8899",
    email: "admissions@hospitelle.com",
  },

  // Menus exact for Hospitelle SiteHeader
  header: {
    navMenus: [
      {
        id: "belajar",
        label: "Belajar",
        href: "/learning-path",
        isDropdown: true,
        items: [
          {
            title: "Katalog Kurikulum",
            desc: "Eksplorasi seluruh kelas perhotelan standar bintang 5.",
            href: "/#featured-courses",
            icon: "book-open",
          },
          {
            title: "Learning Path",
            desc: "Jalur karier bertahap dari pemula hingga profesional bersertifikasi.",
            href: "/learning-path",
            icon: "compass",
          },
          {
            title: "Bootcamp",
            desc: "Pelatihan intensif 12–16 minggu dengan bimbingan praktisi & interview.",
            href: "/#bootcamp",
            icon: "rocket",
          },
        ],
      },
      {
        id: "langganan",
        label: "Langganan",
        href: "/#featured-courses",
        isDropdown: false,
      },
      {
        id: "solusi",
        label: "Solusi",
        href: "/#corporate-training",
        isDropdown: true,
        items: [
          {
            title: "Corporate Training",
            desc: "Standardisasi kurikulum dan peningkatan kapabilitas tim hotel.",
            href: "/#corporate-training",
            icon: "building",
          },
        ],
      },
      {
        id: "program",
        label: "Program",
        href: "#program",
        isDropdown: true,
        items: [
          {
            title: "Bootcamp Hotelier",
            desc: "Pelatihan intensif 12–16 minggu dengan jaminan interview bintang 5.",
            href: "/#bootcamp",
            icon: "rocket",
          },
          {
            title: "Sertifikasi Profesi",
            desc: "Uji kompetensi terakreditasi standar BNSP Pariwisata & ASEAN ACCSTP.",
            href: "/#categories",
            icon: "award",
          },
        ],
      },
      {
        id: "lainnya",
        label: "Lainnya",
        href: "#lainnya",
        isDropdown: true,
        items: [
          {
            title: "Hiring Partners",
            desc: "Jaringan 120+ hotel bintang 5 & kapal pesiar internasional.",
            href: "/#hiring-partner",
            icon: "building",
          },
          {
            title: "Mentorship Praktisi",
            desc: "Bimbingan 1-on-1 bersama Executive Chef, FOM & General Manager.",
            href: "/#mentorship",
            icon: "heart",
          },
          {
            title: "Warta & Riset",
            desc: "Standar SOP bintang 5, audit HACCP dapur & strategi revenue hotel.",
            href: "/#case-study",
            icon: "file-text",
          },
        ],
      },
    ],
  },

  hero: {
    eyebrow: "STANDAR BNSP PARIWISATA & ASEAN ACCSTP • PRAKTIK OPERA PMS",
    titleStart: "Master Hospitality with Excellence,",
    titleHighlight: "Akselerasi Karier Bintang Lima.",
    description:
      "Kurikulum industri perhotelan berstandar global dengan simulasi Opera PMS, bimbingan praktisi bintang 5, review standar pelayanan <24 jam, dan penyaluran kerja ke 120+ jaringan hotel & kapal pesiar dunia.",
    ctaPrimary: "Jelajahi Jalur Karier",
    ctaSecondary: "Tonton Preview Kelas",
    previewDuration: "2 min",
    scriptCallout: "Your Hospitality Career Starts Here ♡",
    stats: [
      {
        value: "45.000+",
        label: "Siswa & Alumni",
        sub: "Terverifikasi",
        icon: "users",
        color: "text-amber-500",
        bgColor: "bg-amber-50",
      },
      {
        value: "120+",
        label: "Mitra Hotel & Cruise",
        sub: "Hiring Network",
        icon: "book",
        color: "text-[#5B3FFF]",
        bgColor: "bg-[#F3EFFF]",
      },
      {
        value: "4.95/5",
        label: "Kepuasan Siswa",
        sub: "96.4% Serapan Kerja",
        icon: "chart",
        color: "text-emerald-500",
        bgColor: "bg-emerald-50",
      },
    ],
  },

  // 10 Comprehensive Hospitality Tracks (Learning Paths)
  categories: [
    {
      id: "front-office",
      name: "Front Office & Guests",
      desc: "Resepsionis, Concierge, Opera PMS Cloud & Protokol VIP",
      iconName: "concierge",
      bgColor: "bg-[#F3EFFF]",
      textColor: "text-[#5B3FFF]",
      count: "48+ Modul",
    },
    {
      id: "housekeeping",
      name: "Housekeeping & Facility",
      desc: "Room Attendant, Bed-Making, Par Stock & Sanitasi Bintang 5",
      iconName: "housekeeping",
      bgColor: "bg-[#EBF5FF]",
      textColor: "text-[#2563EB]",
      count: "42+ Modul",
    },
    {
      id: "fnb",
      name: "Food & Beverage Service",
      desc: "Fine Dining Etiquette, Mixology Cocktail, Barista & POS",
      iconName: "fnb",
      bgColor: "bg-[#FFF7ED]",
      textColor: "text-[#EA580C]",
      count: "56+ Modul",
    },
    {
      id: "culinary",
      name: "Culinary & Kitchen",
      desc: "Brigade System, Mother Sauces, Pastry Bakery & HACCP",
      iconName: "culinary",
      bgColor: "bg-[#FDF2F8]",
      textColor: "text-[#DB2777]",
      count: "64+ Modul",
    },
    {
      id: "sales-revenue",
      name: "Sales & Revenue Mgt",
      desc: "RevPAR, ADR, Dynamic Pricing & OTA Distribution Channels",
      iconName: "sales",
      bgColor: "bg-[#F0FDF4]",
      textColor: "text-[#16A34A]",
      count: "38+ Modul",
    },
    {
      id: "events-mice",
      name: "Events, MICE & Wedding",
      desc: "Banquet Setup, B2B Bidding, Event Planner & Rundown",
      iconName: "events",
      bgColor: "bg-[#FFF1F2]",
      textColor: "text-[#E11D48]",
      count: "30+ Modul",
    },
    {
      id: "tourism-travel",
      name: "Tourism & Travel Ops",
      desc: "Tour Guide, Itinerary Planning, GDS Booking & Ecotourism",
      iconName: "travel",
      bgColor: "bg-[#FEFCE8]",
      textColor: "text-[#CA8A04]",
      count: "32+ Modul",
    },
    {
      id: "cruise-luxury",
      name: "Cruise Ship & Luxury",
      desc: "STCW Maritime Safety, Cruise Crew, Cabin Crew & VIP Butler",
      iconName: "cruise",
      bgColor: "bg-[#FAF5FF]",
      textColor: "text-[#9333EA]",
      count: "35+ Modul",
    },
    {
      id: "management",
      name: "Leadership & GM",
      desc: "Supervisor Transition, P&L Hotel, Audit SOP & Pre-Opening",
      iconName: "management",
      bgColor: "bg-[#F0F9FF]",
      textColor: "text-[#0284C7]",
      count: "28+ Modul",
    },
    {
      id: "digital-skills",
      name: "Digital PMS & AI",
      desc: "Opera Cloud, POS Resto, Channel Manager & AI Concierge",
      iconName: "digital",
      bgColor: "bg-[#F5F3FF]",
      textColor: "text-[#6D28D9]",
      count: "25+ Modul",
    },
  ] as CategoryItem[],

  // Featured Hospitality Courses
  featuredCourses: [
    {
      id: "fo-associate",
      code: "HSP-FO-101",
      title: "Certified Front Desk & Guest Relations Associate",
      category: "Front Office & Opera PMS Cloud",
      discipline: "front-office",
      disciplineTag: "Front Office",
      instructor: "Made Suardana, CHT (Ex-Ritz Carlton)",
      thumbnail: "/hero-front-office.jpg",
      duration: "18:40",
      rating: 4.95,
      reviewsCount: "14.2K",
      level: "Pemula ➔ Supervisor",
      price: "Rp 249.000",
      desc: "Kuasai siklus tamu pre-arrival hingga post-stay, operasional Opera PMS Cloud, handling komplain metode HEARD, protokol tamu VIP, dan komunikasi Bahasa Inggris hotelier bintang lima.",
      skills: [
        "Opera PMS Cloud System",
        "Check-In & Check-Out SOP",
        "Complaint Recovery (HEARD)",
        "VIP & Diplomatic Protocol",
        "Telephone Communication",
        "Front Desk English Fluency",
      ],
      syllabus: [
        "Modul 1: Struktur Industri Perhotelan & Siklus Hidup Tamu (Guest Cycle)",
        "Modul 2: SOP Resepsionis Bintang 5: Registrasi, Keycard & Cashiering",
        "Modul 3: Praktik Sistem PMS: Opera Cloud / Cloudbeds / Mews",
        "Modul 4: Resolusi Komplain & Pemulihan Layanan (HEARD & L.A.S.T.)",
        "Modul 5: Proyek Akhir: Simulasi Check-In Tamu VIP & Night Audit",
      ],
    },
    {
      id: "hk-operations",
      code: "HSP-HK-101",
      title: "5-Star Room Attendant & Housekeeping Operations",
      category: "Housekeeping & Facility Management",
      discipline: "housekeeping",
      disciplineTag: "Housekeeping",
      instructor: "Siti Rahmawati (Executive Housekeeper)",
      thumbnail: "/hero-hospitality-bg.jpg",
      duration: "16:15",
      rating: 4.92,
      reviewsCount: "9.8K",
      level: "Pemula ➔ Staff Profesional",
      price: "Rp 199.000",
      desc: "Standar kebersihan internasional hotel luxury: sequence cleaning kamar, seni bed-making (turndown & duvet full make-up), chemical MSDS safety, par stock linen, dan checklist inspeksi bebas cela.",
      skills: [
        "Sequence Cleaning Method",
        "Bed Making & Turndown Service",
        "Chemical Handling & MSDS",
        "Linen & Par Stock Inventory",
        "Guest Room Inspection QC",
        "Ergonomika & K3 Keselamatan",
      ],
      syllabus: [
        "Modul 1: Alur Kerja Departemen Housekeeping & Hubungan Antar-Divisi",
        "Modul 2: Prosedur Pembersihan Kamar Presisi: Sequence & Ergonomika",
        "Modul 3: Dosis Kimia Pembersih, Mesin Floor Polisher & Standar K3",
        "Modul 4: Manajemen Linen, Par Stock, Trolley Setup & Minibar",
        "Modul 5: Proyek Akhir: Checklist Inspeksi Kamar & Penanganan Lost & Found",
      ],
    },
    {
      id: "fnb-barista",
      code: "HSP-FNB-201",
      title: "Food & Beverage Service & Specialty Barista",
      category: "F&B Service, Mixology & Coffee Craft",
      discipline: "fnb",
      disciplineTag: "F&B Service",
      instructor: "Brian Kusuma & Hendra Barista",
      thumbnail: "/hero-barista-cafe.jpg",
      duration: "22:10",
      rating: 4.96,
      reviewsCount: "16.4K",
      level: "Pemula ➔ Bartender/Captain",
      price: "Rp 299.000",
      desc: "Standar pelayanan restoran bintang lima: table setting formal, tray balance, wine pouring etiquette, teknik upselling natural, operasional POS resto, hingga teknik seduh espresso & latte art.",
      skills: [
        "Fine Dining Table Cover",
        "Wine Service Etiquette",
        "Specialty Espresso & Latte Art",
        "POS Restaurant (Simphony/Moka)",
        "HACCP Food Hygiene",
        "Natural Upselling Strategy",
      ],
      syllabus: [
        "Modul 1: Tipe Pelayanan Makanan: À La Carte, Buffet & Room Service",
        "Modul 2: Table Setting Formal, Wine Pouring & Etika Fine Dining",
        "Modul 3: Operasional Bar: Classic Cocktails (Martini, Negroni, Mojito)",
        "Modul 4: Specialty Coffee: Ekstraksi Espresso, Frothing Susu & Latte Art",
        "Modul 5: Proyek Akhir: Simulasi Pelayanan Lengkap & Billing Restoran",
      ],
    },
    {
      id: "culinary-arts",
      code: "HSP-CUL-101",
      title: "Culinary Arts Foundation & Commercial Kitchen",
      category: "Culinary & Kitchen Operations",
      discipline: "culinary",
      disciplineTag: "Culinary Arts",
      instructor: "Chef Adrian Prasetyo (Executive Sous Chef)",
      thumbnail: "/hero-fb-chef.jpg",
      duration: "24:30",
      rating: 4.94,
      reviewsCount: "11.7K",
      level: "Pemula ➔ Commis Chef",
      price: "Rp 349.000",
      desc: "Fondasi dapur profesional: brigade system, teknik pisau presisi (julienne, brunoise), 5 French mother sauces, penanganan higienis protein (daging, ayam, seafood), dan kepatuhan audit HACCP.",
      skills: [
        "5 French Mother Sauces",
        "Precision Knife Skills",
        "HACCP Food Safety Principles",
        "Protein Butchery & Doneness",
        "Standard Recipe & Food Cost",
        "Kitchen Mise en Place",
      ],
      syllabus: [
        "Modul 1: Kitchen Brigade System & Standar Higienitas Sanitasi HACCP",
        "Modul 2: Seni Memotong Pisau (Julienne, Brunoise, Chiffonade, Dice)",
        "Modul 3: 5 Mother Sauces (Béchamel, Velouté, Espagnole, Hollandaise, Tomate)",
        "Modul 4: Metode Memasak Inti: Sauté, Poach, Braise, Roast & Grill",
        "Modul 5: Proyek Akhir: Standard Recipe Card, Food Cost % & Plating Seni",
      ],
    },
    {
      id: "rev-mgmt",
      code: "HSP-REV-301",
      title: "Hotel Revenue Management & Dynamic Pricing Strategy",
      category: "Revenue Management & GM",
      discipline: "revenue",
      disciplineTag: "Revenue Management",
      instructor: "Denny Gunawan, MBA (Ex-Marriott Director)",
      thumbnail: "/hero-front-office.jpg",
      duration: "21:15",
      rating: 4.97,
      reviewsCount: "8.6K",
      level: "Intermediate ➔ Managerial",
      price: "Rp 389.000",
      desc: "Kuasai strategi RevPAR, ADR, occupancy optimization, demand forecasting, segmentasi pasar corporate vs leisure, dan penetapan tarif dinamis berbasis data pasar.",
      skills: [
        "RevPAR & ADR Optimization",
        "Dynamic Pricing Algorithms",
        "Yield Management",
        "OTA Channel Distribution",
        "Forecasting & Budgeting",
        "Rate Parity Strategy",
      ],
      syllabus: [
        "Modul 1: Metrik Utama Revenue: RevPAR, ADR, TrevPAR & GoPAR",
        "Modul 2: Analisis Permintaan Pasar & Segmentasi Pelanggan Hotel",
        "Modul 3: Manajemen Channel OTA (Booking.com, Agoda, Traveloka)",
        "Modul 4: Strategi Dynamic Pricing & Yield Management Real-Time",
        "Modul 5: Proyek Akhir: Penyusunan Revenue Strategy Deck Tahunan",
      ],
    },
    {
      id: "vip-concierge",
      code: "HSP-CON-201",
      title: "Luxury Hotel Butler Service & VVIP Diplomatic Concierge",
      category: "Front Office & Concierge",
      discipline: "front-office",
      disciplineTag: "Executive Butler",
      instructor: "Victoria Chandra (Head Butler Luxury Resort)",
      thumbnail: "/hero-hospitality-bg.jpg",
      duration: "19:40",
      rating: 4.98,
      reviewsCount: "7.1K",
      level: "Staff ➔ Head Butler",
      price: "Rp 329.000",
      desc: "Protokol pelayanan butler hotel bintang 5: handling tamu kepresidenan & diplomatik, personalized packing/unpacking koper, private dining, serta etika kerahasiaan VVIP.",
      skills: [
        "VVIP Diplomatic Protocol",
        "Personalized Butler Service",
        "Luggage Packing Artistry",
        "Private Suite Dining",
        "Discretion & NDA Compliance",
        "Les Clefs d'Or Standards",
      ],
      syllabus: [
        "Modul 1: Sejarah & Filosofi Butler Modern Hotel Bintang Lima",
        "Modul 2: Protokol Tamu Kenegaraan, Selebriti & VVIP Internasional",
        "Modul 3: Seni Valet Service: Perawatan Jas, Gaun & Packing Koper",
        "Modul 4: Private In-Suite Dining & Bar Etiquette Eksklusif",
        "Modul 5: Proyek Akhir: Simulasi Penyambutan Tamu Diplomatik VVIP",
      ],
    },
  ] as FeaturedCourse[],

  // Learning Journey for hotelier students
  learningJourney: [
    {
      id: "lj-1",
      title: "Opera PMS & Front Office Guest Cycle",
      category: "Front Office & Resepsionis",
      percentage: 85,
      color: "bg-[#5B3FFF]",
      iconType: "code",
    },
    {
      id: "lj-2",
      title: "5-Star Sequence Cleaning & Bed-Making",
      category: "Housekeeping & Facility",
      percentage: 60,
      color: "bg-[#2563EB]",
      iconType: "data",
    },
    {
      id: "lj-3",
      title: "HACCP Food Safety & Kitchen Hygiene",
      category: "Culinary & Food Safety",
      percentage: 40,
      color: "bg-[#DB2777]",
      iconType: "chat",
    },
  ] as ProgressItem[],

  studyGoals: [
    {
      id: "sg-1",
      text: "Selesaikan simulasi Check-In & Room Assignment di Opera PMS",
      completed: true,
    },
    {
      id: "sg-2",
      text: "Praktik role-play penanganan komplain tamu metode HEARD & L.A.S.T.",
      completed: false,
    },
    {
      id: "sg-3",
      text: "Ujian sertifikasi HACCP Food Safety & Cross-Contamination Prevention",
      completed: false,
    },
  ] as StudyGoal[],

  // Hospitality Career Bootcamps
  bootcamps: [
    {
      id: "bootcamp-1",
      batch: "BATCH 12",
      disciplineBadge: "JALUR FRONT OFFICE",
      quota: "8 KURSI TERSISA",
      title: "5-Star Hotel Front Desk Specialist Bootcamp",
      desc: "Program akselerasi intensif menguasai Opera PMS Cloud, manajemen reservasi OTA, protokol tamu VIP, dan komunikasi bahasa Inggris hotelier internasional. Garansi interview di hotel bintang 5.",
      duration: "12 Minggu",
      mode: "Online Live + Role-Play On-Site",
      accentColor: "#10B981",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      image: "/hero-front-office.jpg",
      highlights: [
        "Opera PMS Cloud Certified",
        "VIP & Diplomatic Protocol",
        "Complaint Recovery HEARD",
        "Garansi Interview Bintang 5",
      ],
    },
    {
      id: "bootcamp-2",
      batch: "BATCH 07",
      disciplineBadge: "JALUR CRUISE & KAPAL PESIAR",
      quota: "6 KURSI TERSISA",
      title: "International Cruise Ship Crew & STCW Ready",
      desc: "Persiapan lengkap menembus industri kapal pesiar internasional: etika pelayanan luxury maritim, pemahaman keselamatan STCW, maritime English, dan simulasi interview agen kapal pesiar resmi.",
      duration: "16 Minggu",
      mode: "Intensive Live + Interview Prep",
      accentColor: "#F59E0B",
      accentBg: "bg-amber-50 text-amber-700 border-amber-200",
      image: "/hero-hospitality-bg.jpg",
      highlights: [
        "STCW Safety Familiarization",
        "Maritime English Interview",
        "Luxury Service Sequence",
        "Akses 12+ Cruise Agencies",
      ],
    },
    {
      id: "bootcamp-3",
      batch: "BATCH 09",
      disciplineBadge: "JALUR CULINARY & F&B",
      quota: "10 KURSI TERSISA",
      title: "Professional Commis Chef & Commercial Kitchen",
      desc: "Kuasai alur kerja dapur komersial, teknik kuliner kontinental dan nusantara, audit HACCP internasional, menu engineering, dan pengendalian food cost % bersama Executive Chef berpengalaman.",
      duration: "14 Minggu",
      mode: "Live Demo + Kitchen Portofolio",
      accentColor: "#06B6D4",
      accentBg: "bg-cyan-50 text-cyan-700 border-cyan-200",
      image: "/hero-fb-chef.jpg",
      highlights: [
        "Sertifikasi HACCP Food Safety",
        "Menu Costing & Food Waste",
        "Commercial Kitchen Workflow",
        "Penyaluran ke Resto & Hotel Bintang 5",
      ],
    },
    {
      id: "bootcamp-4",
      batch: "BATCH 04",
      disciplineBadge: "JALUR REVENUE & SALES",
      quota: "12 KURSI TERSISA",
      title: "Hotel Revenue Management & OTA Distribution",
      desc: "Strategi memaksimalkan RevPAR, formulasi dynamic pricing harian, optimasi channel manager (Booking.com, Agoda, Traveloka), dan penyusunan strategi penjualan korporat & MICE.",
      duration: "10 Minggu",
      mode: "Live Strategy + Real Case Study",
      accentColor: "#A855F7",
      accentBg: "bg-purple-50 text-purple-700 border-purple-200",
      image: "/hero-barista-cafe.jpg",
      highlights: [
        "RevPAR & ADR Maximization",
        "OTA Channel Manager Mastery",
        "Dynamic Yield Pricing",
        "Mentoring DOSM Senior",
      ],
    },
  ] as BootcampItem[],

  // Verified Hotelier Alumni Impact
  alumni: [
    {
      id: "impact-1",
      initials: "FA",
      name: "Fajar Ardiansyah",
      role: "Assistant Front Office Manager",
      company: "The Ritz-Carlton Bali",
      course: "FRONT OFFICE & GUEST RELATIONS",
      salaryJump: "+160% Kenaikan Karier",
      timeToHired: "35 Hari Pasca Lulus",
      image: "/alumni/alumni_1.jpg",
      headline:
        "Dari Daily Worker Hingga Menjadi Assistant FOM di Resort Bintang 5 Bali",
      quote:
        "Pelatihan Opera PMS dan role-play simulasi penanganan tamu VIP di Hospitelle membuat saya langsung percaya diri memimpin shift reception di hotel luxury bintang lima.",
      keySkills: [
        "Opera PMS Cloud",
        "VIP Guest Protocol",
        "Yield Management",
        "HEARD Recovery",
      ],
    },
    {
      id: "impact-2",
      initials: "MK",
      name: "Maya Kartika",
      role: "Floor Supervisor & Executive HK",
      company: "Ayana Resort & Spa",
      course: "5-STAR HOUSEKEEPING OPERATIONS",
      salaryJump: "+135% Promosi Jabatan",
      timeToHired: "Promosi Internal 3 Bulan",
      image: "/alumni/alumni_2.jpg",
      headline:
        "Memimpin 80+ Tim Room Attendant dengan Efisiensi Par Stock dan Standar Sanitasi Bintang 5",
      quote:
        "Modul inventory control linen, par stock, dan inspeksi kamar berstandar internasional memberi saya keunggulan manajerial yang diakui manajemen eksekutif.",
      keySkills: [
        "Par Stock Inventory",
        "Room Inspection QC",
        "Chemical MSDS Safety",
        "Budgeting HK",
      ],
    },
    {
      id: "impact-3",
      initials: "DA",
      name: "Dimas Aditya",
      role: "Head Bartender & Mixologist",
      company: "Kempinski Hotels",
      course: "F&B SERVICE & MIXOLOGY",
      salaryJump: "+175% Kompensasi Global",
      timeToHired: "40 Hari Pasca Lulus",
      image: "/alumni/alumni_3.jpg",
      headline:
        "Menguasai 30+ Resep Classic Cocktail dan Standar Wine Sommelier Hingga Tembus Hotel Bersejarah",
      quote:
        "Kurikulum F&B di sini tidak hanya mengajarkan teknik menuang, tapi pemahaman mendalam tentang hospitality storytelling dan hospitality english yang elegan.",
      keySkills: [
        "Classic & Craft Cocktails",
        "Wine Pairing Etiquette",
        "Bar Costing & Stock",
        "Resto POS Oracle",
      ],
    },
    {
      id: "impact-4",
      initials: "GM",
      name: "Gita Maharani",
      role: "Director of Revenue Strategy",
      company: "Marriott International",
      course: "HOTEL REVENUE & OTA MANAGEMENT",
      salaryJump: "+220% Akselerasi Karier",
      timeToHired: "45 Hari Pasca Lulus",
      image: "/alumni/alumni_4.jpg",
      headline:
        "Meningkatkan RevPAR Hotel Sebesar 28% Melalui Algoritma Dynamic Pricing & Channel OTA",
      quote:
        "Pemodelan yield management dan negosiasi channel manager OTA yang dipelajari di Hospitelle menjadi playbook harian saya dalam mendongkrak profitabilitas hotel.",
      keySkills: [
        "RevPAR & ADR Forecasting",
        "OTA Channel Optimization",
        "Dynamic Yield Pricing",
        "STR Report Analysis",
      ],
    },
  ] as AlumniItem[],

  // Articles & Industry Research for Hospitelle
  articles: [
    {
      id: "art-1",
      slug: "protokol-pelayanan-tamu-vip-diplomat-hotel-bintang-5",
      title:
        "Protokol Pelayanan Tamu VIP & Diplomat: Standar Keramahtamahan Hotel Mewah Bintang 5",
      category: "GUEST RELATIONS & FO",
      categoryColor: "#10B981",
      readTime: "5 MIN READ",
      date: "28 NOV 2026",
      author: "Made Suardana, CHT",
      authorRole: "Former Director of Rooms",
      authorInitial: "MS",
      excerpt:
        "Panduan praktis menyusun pre-arrival briefing, penataan private amenities, standard greeting tanpa cela, dan tata krama penanganan komplain tamu level VVIP.",
      image: "/hero-front-office.jpg",
    },
    {
      id: "art-2",
      slug: "audit-haccp-keamanan-pangan-dapur-hotel",
      title:
        "Audit HACCP dan Keamanan Pangan: Menghilangkan Risiko Kontaminasi Silang di Dapur Komersial",
      category: "CULINARY & FOOD SAFETY",
      categoryColor: "#F59E0B",
      readTime: "7 MIN READ",
      date: "25 NOV 2026",
      author: "Chef Adrian Prasetyo",
      authorRole: "Executive Chef & Food Auditor",
      authorInitial: "AP",
      excerpt:
        "Dekomposisi 7 prinsip HACCP, sistem rotasi FIFO bahan baku, kontrol suhu kritis chiller/freezer, dan checklist sanitasi harian untuk menjamin keamanan higienitas santapan tamu.",
      image: "/hero-fb-chef.jpg",
    },
    {
      id: "art-3",
      slug: "strategi-revenue-management-dynamic-pricing-high-season",
      title:
        "Strategi Revenue Management Hotel: Optimasi Dynamic Pricing Menjelang High Season & Libur Panjang",
      category: "REVENUE & DISTRIBUTION",
      categoryColor: "#8B5CF6",
      readTime: "6 MIN READ",
      date: "22 NOV 2026",
      author: "Gita Maharani",
      authorRole: "Director of Revenue Strategy",
      authorInitial: "GM",
      excerpt:
        "Analisis penetapan rate harian kamar hotel, taktik rate parity antar kanal OTA (Booking.com, Agoda, Traveloka), dan kalkulasi overbooking buffer guna mendongkrak RevPAR.",
      image: "/hero-barista-cafe.jpg",
    },
    {
      id: "art-4",
      slug: "standar-operasional-prosedur-housekeeping-turndown-service",
      title:
        "Standard Operating Procedure (SOP) 5-Star Bed Making & Turndown Service: Detail Presisi Housekeeping Luxury",
      category: "HOUSEKEEPING EXCELLENCE",
      categoryColor: "#2563EB",
      readTime: "6 MIN READ",
      date: "20 NOV 2026",
      author: "Siti Rahmawati",
      authorRole: "Executive Housekeeper",
      authorInitial: "SR",
      excerpt:
        "Eksplorasi teknik lipatan sudut mitering 45 derajat, sanitasi linen par stock 3, dan inspeksi kerapian kamar bebas cela untuk memastikan kenyamanan tamu hotel bintang lima.",
      image: "/hero-hospitality-bg.jpg",
    },
    {
      id: "art-5",
      slug: "karier-kapal-pesiar-standar-stcw-maritime-hospitality",
      title:
        "Karier Kapal Pesiar Internasional: Standar Keselamatan STCW dan Pelayanan Luxury Dining di Laut Lepas",
      category: "CRUISE & MARITIME",
      categoryColor: "#0284C7",
      readTime: "8 MIN READ",
      date: "18 NOV 2026",
      author: "Brian Kusuma",
      authorRole: "Cruise Hospitality Specialist",
      authorInitial: "BK",
      excerpt:
        "Panduan praktis memenuhi kualifikasi STCW maritim, kemampuan bahasa Inggris hotelier maritim, adaptasi budaya multinasional, dan strategi lolos seleksi agen kapal pesiar global.",
      image: "/hero-learning-mentorship.jpg",
    },
  ] as ArticleItem[],

  // Hiring Partners network
  partners: [
    { name: "Marriott International", badge: "Luxury Hotel Chain" },
    { name: "The Ritz-Carlton", badge: "Ultra Luxury Hospitality" },
    { name: "Ayana Resort Bali", badge: "World Luxury Resort" },
    { name: "Kempinski Hotels", badge: "European Luxury Heritage" },
    { name: "Grand Hyatt", badge: "Premium Business & Resort" },
    { name: "Accor Hotels", badge: "Global Hospitality Group" },
    { name: "Royal Caribbean", badge: "World Premier Cruise Line" },
    { name: "Carnival Cruise Line", badge: "Global Maritime Hospitality" },
  ],
};

export const educationData = anvieoData;
