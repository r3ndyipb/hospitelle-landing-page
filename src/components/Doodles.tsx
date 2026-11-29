import React from "react";

// Hand-drawn sunburst / spark doodle (3-5 radiating lines)
export function DoodleBurst({
  className = "w-6 h-6",
  color = "#0D1E36",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 4V12M32 10L26 16M36 24H28M8 10L14 16M4 24H12M10 32L16 26M30 32L24 26"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Corner 3-ray burst as seen in reference
export function CornerRays({
  className = "w-7 h-7",
  color = "#0D1E36",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6 26L18 14M22 8L16 16M28 20L16 18"
        stroke={color}
        strokeWidth="2.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-drawn curved arrow with arrowhead pointing down-right
export function CurvedDoodleArrow({
  className = "w-16 h-16",
  color = "#0D1E36",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M15 15 C 35 10, 65 25, 70 55"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="none"
      />
      {/* Arrowhead */}
      <path
        d="M58 50 L 71 58 L 74 44"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Big Ben line art silhouette for the hero background
export function BigBenIllustration({
  className = "w-48 h-96",
  color = "#0D1E36",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Tower Spire */}
      <path d="M80 10 L80 35 M75 35 L85 35 L80 10 Z" stroke={color} strokeWidth="1.75" fill="none" />
      <path d="M68 65 L92 65 L80 35 Z" stroke={color} strokeWidth="1.75" />
      {/* Belfry level */}
      <rect x="62" y="65" width="36" height="50" rx="2" stroke={color} strokeWidth="1.75" />
      <path d="M68 75 L74 75 M86 75 L92 75 M70 85 L90 85 M70 95 L90 95" stroke={color} strokeWidth="1.5" />
      {/* Clock Faces */}
      <rect x="52" y="115" width="56" height="60" rx="3" stroke={color} strokeWidth="2" />
      <circle cx="80" cy="145" r="20" stroke={color} strokeWidth="2" fill="white" fillOpacity="0.4" />
      <circle cx="80" cy="145" r="16" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      {/* Clock hands */}
      <path d="M80 145 L80 134 M80 145 L89 145" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
      {/* Lower tower column */}
      <rect x="56" y="175" width="48" height="190" stroke={color} strokeWidth="2" />
      {/* Vertical architectural grooved windows */}
      <line x1="66" y1="185" x2="66" y2="355" stroke={color} strokeWidth="1.25" />
      <line x1="75" y1="185" x2="75" y2="355" stroke={color} strokeWidth="1.25" />
      <line x1="85" y1="185" x2="85" y2="355" stroke={color} strokeWidth="1.25" />
      <line x1="94" y1="185" x2="94" y2="355" stroke={color} strokeWidth="1.25" />
      {/* Horizontal banding */}
      <line x1="56" y1="230" x2="104" y2="230" stroke={color} strokeWidth="1.5" />
      <line x1="56" y1="285" x2="104" y2="285" stroke={color} strokeWidth="1.5" />
      <line x1="56" y1="340" x2="104" y2="340" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

// UK Flag badge for book cover illustration
export function UkFlagBadge({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <clipPath id="uk-clip">
        <rect width="60" height="40" rx="3" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0 L60 40 M60 0 L0 40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0 V40 M0 20 H60" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M30 0 V40 M0 20 H60" stroke="#C8102E" strokeWidth="7" />
      </g>
    </svg>
  );
}
