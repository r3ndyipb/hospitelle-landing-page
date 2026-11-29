"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  Compass,
  CreditCard,
  Ticket,
  Rocket,
  Award,
  Building2,
  HeartHandshake,
  FileText,
} from "lucide-react";
import { anvieoData } from "@/lib/content";

interface NavbarProps {
  onSignUpClick?: () => void;
  onTokenClick?: () => void;
  onSearchClick?: () => void;
}

export function Navbar({
  onSignUpClick,
  onTokenClick,
  onSearchClick,
}: NavbarProps) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const iconMap: Record<string, React.ElementType> = {
    "book-open": BookOpen,
    compass: Compass,
    "credit-card": CreditCard,
    ticket: Ticket,
    rocket: Rocket,
    award: Award,
    building: Building2,
    heart: HeartHandshake,
    "file-text": FileText,
  };

  const navMenus = anvieoData.header.navMenus;

  const handleDropdownItemClick = (href: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);

    if (href === "#token-activation") {
      onTokenClick?.();
      return;
    }

    if (href.startsWith("/#")) {
      const hash = href.replace("/#", "#");
      if (typeof window !== "undefined" && window.location.pathname === "/") {
        const targetId = hash.replace("#", "");
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.location.href = href;
      return;
    }

    if (href.startsWith("/")) {
      window.location.href = href;
      return;
    }

    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${isScrolled
        ? "backdrop-blur-2xl bg-white/75 border-b border-white/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.06)]"
        : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-22 flex items-center justify-between">
        {/* Left Side: Brand Logo (Agak Besar) & Navigation Menu (Pojok Kiri) */}
        <div className="flex items-center gap-6 lg:gap-10">
          {/* Brand Logo - Hospitelle agak besar */}
          <a href="/" className="flex items-center shrink-0 group py-1">
            <div className="relative h-11 sm:h-13 lg:h-14 w-auto flex items-center group-hover:scale-[1.02] transition-transform">
              <Image
                src="/hospitelle-logo.png"
                alt="Hospitelle — Learn • Train • Excel"
                width={220}
                height={73}
                priority
                className="h-11 sm:h-13 lg:h-14 w-auto object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation - Berada di Pojok Kiri berdampingan dengan logo, ukuran font normal (text-sm) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#2D3748]">
            {navMenus.map((menu) => {
              if (menu.isDropdown) {
                const isOpen = openDropdown === menu.id;
                const isChildActive = menu.items?.some((item) => pathname === item.href);
                const isDropdownActive = isOpen || isChildActive;

                return (
                  <div key={menu.id} className="relative">
                    <button
                      onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                      className={`flex items-center gap-1.5 py-2 text-sm transition hover:text-[#1E5086] ${
                        isDropdownActive
                          ? "text-[#1E5086] font-bold"
                          : "text-[#2D3748]"
                      }`}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-[#1E5086]"
                            : isChildActive
                            ? "text-[#1E5086]"
                            : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu Popover with Apple Glass aesthetics */}
                    {isOpen && (
                      <div className="absolute top-full left-0 mt-2.5 w-76 rounded-2xl bg-white/95 backdrop-blur-2xl border border-white/60 shadow-[0_16px_40px_rgba(0,0,0,0.1)] p-2.5 animate-in fade-in zoom-in-95 duration-150 z-50">
                        {menu.items?.map((subItem) => {
                          const IconComponent =
                            iconMap[subItem.icon] || FileText;
                          const isSubActive = pathname === subItem.href;

                          return (
                            <button
                              key={subItem.title}
                              onClick={() =>
                                handleDropdownItemClick(subItem.href)
                              }
                              className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition group ${
                                isSubActive ? "bg-[#EBF2F8]/70" : "hover:bg-white/80"
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform mt-0.5 ${
                                  isSubActive
                                    ? "bg-[#1E5086] text-white"
                                    : "bg-[#EBF2F8] text-[#1E5086]"
                                }`}
                              >
                                <IconComponent className="w-4 h-4 stroke-[2]" />
                              </div>
                              <div className="flex-1">
                                <div
                                  className={`text-sm leading-tight transition-colors ${
                                    isSubActive
                                      ? "text-[#1E5086] font-bold"
                                      : "font-semibold text-[#191B26] group-hover:text-[#1E5086]"
                                  }`}
                                >
                                  {subItem.title}
                                </div>
                                <div className="text-xs text-[#7A8699] mt-0.5 leading-snug">
                                  {subItem.desc}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive =
                activeTab === menu.id ||
                (menu.href !== "/" && pathname === menu.href);

              return (
                <a
                  key={menu.id}
                  href={menu.href}
                  onClick={() => {
                    setActiveTab(menu.id);
                    setOpenDropdown(null);
                  }}
                  className={`relative py-2 text-sm transition hover:text-[#1E5086] ${
                    isActive ? "text-[#1E5086] font-bold" : "text-[#2D3748]"
                  }`}
                >
                  <span>{menu.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-[#1E5086]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right Action Tools: Search & Daftar Sekarang */}
        <div className="flex items-center gap-3">
          {/* Search Button */}
          <button
            onClick={onSearchClick}
            aria-label="Pencarian Kursus"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#4A5568] hover:text-[#191B26] hover:bg-black/5 transition"
          >
            <Search className="w-4 h-4 stroke-[2]" />
          </button>

          {/* Daftar / Login Solid Purple Pill Button */}
          <button
            onClick={onSignUpClick}
            className="hidden sm:inline-flex px-6 py-2.5 rounded-full bg-[#5B3FFF] hover:bg-[#4B2FE6] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition active:scale-[0.98]"
          >
            Daftar / Login
          </button>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
              className="p-2 rounded-xl text-[#191B26] hover:bg-black/5 transition"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#EAE6DF] bg-white/95 backdrop-blur-2xl px-6 py-6 shadow-xl animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-3">
            {navMenus.map((menu) => {
              if (menu.isDropdown) {
                const isOpen = openDropdown === menu.id;
                const isChildActive = menu.items?.some(
                  (item) => pathname === item.href
                );
                const isDropdownActive = isOpen || isChildActive;

                return (
                  <div
                    key={menu.id}
                    className="border-b border-[#EAE6DF]/60 pb-2"
                  >
                    <button
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : menu.id)
                      }
                      className={`w-full flex items-center justify-between py-2 text-base font-bold ${
                        isDropdownActive ? "text-[#1E5086]" : "text-[#191B26]"
                      }`}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isOpen
                            ? "rotate-180 text-[#1E5086]"
                            : isChildActive
                            ? "text-[#1E5086]"
                            : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pl-3 pt-1 pb-2 space-y-2">
                        {menu.items?.map((sub) => {
                          const isSubActive = pathname === sub.href;
                          return (
                            <button
                              key={sub.title}
                              onClick={() => handleDropdownItemClick(sub.href)}
                              className="w-full text-left py-2 text-sm text-[#4A5568] hover:text-[#1E5086] flex items-center gap-2"
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isSubActive
                                    ? "bg-[#1E5086]"
                                    : "bg-[#1E5086]/40"
                                }`}
                              ></span>
                              <div>
                                <span
                                  className={`block ${
                                    isSubActive
                                      ? "text-[#1E5086] font-bold"
                                      : "font-semibold text-[#191B26]"
                                  }`}
                                >
                                  {sub.title}
                                </span>
                                <span className="text-xs text-[#7A8699]">
                                  {sub.desc}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive =
                activeTab === menu.id ||
                (menu.href !== "/" && pathname === menu.href);

              return (
                <a
                  key={menu.id}
                  href={menu.href}
                  onClick={() => {
                    setActiveTab(menu.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2.5 text-base border-b border-[#EAE6DF]/60 ${
                    isActive
                      ? "text-[#1E5086] font-bold"
                      : "font-semibold text-[#191B26] hover:text-[#1E5086]"
                  }`}
                >
                  {menu.label}
                </a>
              );
            })}

            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignUpClick?.();
                }}
                className="w-full py-3 rounded-full bg-[#5B3FFF] text-white text-sm font-bold shadow-md"
              >
                Daftar / Login
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
