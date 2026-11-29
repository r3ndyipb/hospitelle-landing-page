"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

export interface HeroSlide {
  src: string;
  alt: string;
  category: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/hero-hospitality-bg.jpg",
    alt: "Housekeeping & Room Presentation Training",
    category: "Housekeeping Excellence",
  },
  {
    src: "/hero-front-office.jpg",
    alt: "Front Office & Luxury Guest Service Reception",
    category: "Front Office & Reception",
  },
  {
    src: "/hero-fb-chef.jpg",
    alt: "Food & Beverage Service and Culinary Arts",
    category: "F&B & Banquet Service",
  },
  {
    src: "/hero-barista-cafe.jpg",
    alt: "Professional Barista & Coffee Lounge Service",
    category: "Barista & Cafe Craft",
  },
];

const COLS = 6;
const ROWS = 4;

export function RubikHeroImage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Preload all 3 images to browser cache immediately
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.src;
    });
  }, []);

  const triggerTransition = useCallback(
    (targetIndex: number) => {
      if (isTransitioning || targetIndex === currentIndex) return;

      setNextIndex(targetIndex);
      setIsTransitioning(true);
      setIsFlipping(false);

      // Trigger the 3D Rubik vanish on next animation frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsFlipping(true);
        });
      });

      // Complete transition after all tiles finish vanishing
      // Max delay: (3 + 5) * 70ms = 560ms + 800ms duration = 1360ms
      setTimeout(() => {
        setCurrentIndex(targetIndex);
        setNextIndex(null);
        setIsTransitioning(false);
        setIsFlipping(false);
      }, 1450);
    },
    [currentIndex, isTransitioning]
  );

  const goToNext = useCallback(() => {
    const next = (currentIndex + 1) % HERO_SLIDES.length;
    triggerTransition(next);
  }, [currentIndex, triggerTransition]);

  // Jeda waktu tampil lebih lama (setiap 8.5 detik) agar foto dinikmati dengan santai
  useEffect(() => {
    if (isPaused || isTransitioning) return;

    timerRef.current = setTimeout(() => {
      goToNext();
    }, 8500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex, isPaused, isTransitioning, goToNext]);

  const currentSlide = HERO_SLIDES[currentIndex];
  const incomingSlide = nextIndex !== null ? HERO_SLIDES[nextIndex] : null;

  return (
    <div
      className="relative w-full lg:w-auto h-full lg:aspect-[1024/681] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Layer 1: Underneath Base Image (Incoming image during transition, or current image when idle) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={incomingSlide ? incomingSlide.src : currentSlide.src}
          alt={incomingSlide ? incomingSlide.alt : currentSlide.alt}
          fill
          priority
          className="object-cover object-center lg:object-cover lg:object-center"
          sizes="(max-width: 1024px) 100vw, 75vw"
        />
      </div>

      {/* Layer 2: 3D Rubik Cube Tiles Grid (Renders top image and vanishes in 3D Rubik blocks during transition) */}
      {isTransitioning && (
        <div
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
            perspective: "1000px",
          }}
        >
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((_, c) => {
              // Diagonal wave delay: top-left to bottom-right
              const delay = (r + c) * 70;
              return (
                <div
                  key={`${r}-${c}`}
                  className="relative overflow-hidden"
                  style={{
                    transformStyle: "preserve-3d",
                    transition:
                      "transform 0.8s cubic-bezier(0.34, 1.35, 0.64, 1), opacity 0.7s ease, filter 0.7s ease",
                    transitionDelay: `${delay}ms`,
                    transform: isFlipping
                      ? "perspective(700px) rotateY(110deg) rotateX(45deg) scale(0.12)"
                      : "perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)",
                    opacity: isFlipping ? 0 : 1,
                    filter: isFlipping
                      ? "brightness(1.25) contrast(1.1)"
                      : "brightness(1)",
                    boxShadow: isFlipping
                      ? "0 10px 30px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.4)"
                      : "none",
                  }}
                >
                  {/* Sliced Image Fragment for Tile (r, c) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentSlide.src}
                    alt=""
                    className="absolute max-w-none pointer-events-none object-cover object-center"
                    style={{
                      width: `${COLS * 100}%`,
                      height: `${ROWS * 100}%`,
                      left: `-${c * 100}%`,
                      top: `-${r * 100}%`,
                    }}
                  />
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
