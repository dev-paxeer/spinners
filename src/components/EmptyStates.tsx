// ─── Empty State Illustrations ───
// Warm charcoal + sage palette: #161615 bg, #e3d9d4 cream, #99bd9c sage,
// #4a463f stone, #2a2a27 border, #96918e muted

import React from 'react';

const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 200 160',
  fill: 'none',
};

// ─── 1. Empty Search ───
export const EmptySearch = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Background circle */}
    <circle cx="100" cy="80" r="60" stroke="#2a2a27" strokeWidth="1" />
    <circle cx="100" cy="80" r="45" stroke="#2a2a27" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />
    {/* Magnifying glass */}
    <circle cx="88" cy="72" r="22" stroke="#e3d9d4" strokeWidth="1.5" />
    <line x1="104" y1="88" x2="122" y2="106" stroke="#e3d9d4" strokeWidth="1.5" strokeLinecap="square" />
    {/* Small decorative dots */}
    <circle cx="130" cy="50" r="3" fill="#99bd9c" opacity="0.4" />
    <circle cx="60" cy="110" r="2" fill="#99bd9c" opacity="0.3" />
    <circle cx="145" cy="95" r="1.5" fill="#4a463f" />
  </svg>
);

// ─── 2. Empty Inbox ───
export const EmptyInbox = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Envelope body */}
    <rect x="40" y="50" width="120" height="80" rx="0" stroke="#2a2a27" strokeWidth="1" />
    {/* Envelope flap */}
    <path d="M40 50 L100 90 L160 50" stroke="#e3d9d4" strokeWidth="1.5" strokeLinejoin="miter" />
    {/* Inner lines */}
    <line x1="40" y1="130" x2="100" y2="90" stroke="#4a463f" strokeWidth="1" />
    <line x1="160" y1="130" x2="100" y2="90" stroke="#4a463f" strokeWidth="1" />
    {/* Floating letter */}
    <rect x="80" y="25" width="40" height="50" rx="0" stroke="#99bd9c" strokeWidth="1" opacity="0.4" />
    <line x1="88" y1="40" x2="112" y2="40" stroke="#99bd9c" strokeWidth="1" opacity="0.3" />
    <line x1="88" y1="50" x2="108" y2="50" stroke="#99bd9c" strokeWidth="1" opacity="0.3" />
  </svg>
);

// ─── 3. No Files ───
export const NoFiles = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Folder */}
    <path d="M55 60 L75 60 L85 50 L145 50 A5 5 0 0 1 150 55 L150 120 A5 5 0 0 1 145 125 L55 125 A5 5 0 0 1 50 120 L50 65 A5 5 0 0 1 55 60Z" stroke="#2a2a27" strokeWidth="1" />
    {/* File inside */}
    <path d="M75 80 L75 110 L125 110 L125 90 L115 80Z" stroke="#e3d9d4" strokeWidth="1" />
    <line x1="115" y1="80" x2="115" y2="90" stroke="#e3d9d4" strokeWidth="1" />
    <line x1="115" y1="90" x2="125" y2="90" stroke="#e3d9d4" strokeWidth="1" />
    {/* File lines */}
    <line x1="85" y1="95" x2="115" y2="95" stroke="#4a463f" strokeWidth="1" />
    <line x1="85" y1="102" x2="110" y2="102" stroke="#4a463f" strokeWidth="1" />
    {/* Small floating file */}
    <rect x="155" y="35" width="20" height="28" rx="0" stroke="#99bd9c" strokeWidth="1" opacity="0.3" />
  </svg>
);

// ─── 4. No Notifications ───
export const NoNotifications = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Bell */}
    <path d="M100 30 L100 35" stroke="#e3d9d4" strokeWidth="1.5" strokeLinecap="square" />
    <path d="M70 110 C70 110, 70 50, 100 45 C130 50, 130 110, 130 110" stroke="#e3d9d4" strokeWidth="1.5" />
    <line x1="60" y1="110" x2="140" y2="110" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* Clapper */}
    <path d="M90 115 C90 125, 110 125, 110 115" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    {/* Crossed out */}
    <line x1="50" y1="40" x2="150" y2="120" stroke="#4a463f" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
    {/* Decorative dots */}
    <circle cx="45" cy="60" r="2" fill="#99bd9c" opacity="0.3" />
    <circle cx="155" cy="80" r="1.5" fill="#99bd9c" opacity="0.2" />
  </svg>
);

// ─── 5. No Internet ───
export const NoInternet = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Globe */}
    <circle cx="100" cy="80" r="40" stroke="#2a2a27" strokeWidth="1" />
    <ellipse cx="100" cy="80" rx="40" ry="16" stroke="#4a463f" strokeWidth="1" />
    <line x1="100" y1="40" x2="100" y2="120" stroke="#4a2a27" strokeWidth="1" />
    <path d="M70 55 Q100 80 130 55" stroke="#4a463f" strokeWidth="1" fill="none" />
    <path d="M70 105 Q100 80 130 105" stroke="#4a463f" strokeWidth="1" fill="none" />
    {/* WiFi arcs */}
    <path d="M65 55 Q100 25 135 55" stroke="#e3d9d4" strokeWidth="1.5" opacity="0.3" />
    <path d="M72 48 Q100 28 128 48" stroke="#e3d9d4" strokeWidth="1.5" opacity="0.5" />
    <path d="M79 41 Q100 31 121 41" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* X mark */}
    <line x1="130" y1="110" x2="150" y2="130" stroke="#99bd9c" strokeWidth="1.5" />
    <line x1="150" y1="110" x2="130" y2="130" stroke="#99bd9c" strokeWidth="1.5" />
  </svg>
);

// ─── 6. Empty Trash ───
export const EmptyTrash = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Trash can */}
    <rect x="60" y="50" width="80" height="85" rx="0" stroke="#2a2a27" strokeWidth="1" />
    <line x1="50" y1="50" x2="150" y2="50" stroke="#e3d9d4" strokeWidth="1.5" />
    <rect x="85" y="38" width="30" height="12" rx="0" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* Vertical lines */}
    <line x1="80" y1="65" x2="80" y2="120" stroke="#4a463f" strokeWidth="1" />
    <line x1="100" y1="65" x2="100" y2="120" stroke="#4a463f" strokeWidth="1" />
    <line x1="120" y1="65" x2="120" y2="120" stroke="#4a463f" strokeWidth="1" />
    {/* Floating leaf/particle */}
    <path d="M155 100 Q160 90 165 95 Q160 100 155 100" stroke="#99bd9c" strokeWidth="1" fill="none" opacity="0.5" />
  </svg>
);

// ─── 7. No Data ───
export const NoData = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Chart area */}
    <rect x="35" y="30" width="130" height="100" rx="0" stroke="#2a2a27" strokeWidth="1" />
    {/* Grid lines */}
    <line x1="35" y1="55" x2="165" y2="55" stroke="#2a2a27" strokeWidth="0.5" />
    <line x1="35" y1="80" x2="165" y2="80" stroke="#2a2a27" strokeWidth="0.5" />
    <line x1="35" y1="105" x2="165" y2="105" stroke="#2a2a27" strokeWidth="0.5" />
    {/* Dotted line where chart would be */}
    <path d="M45 110 L70 95 L95 100 L120 70 L145 60 L160 45" stroke="#4a463f" strokeWidth="1" strokeDasharray="4 4" fill="none" />
    {/* Chart points */}
    <circle cx="70" cy="95" r="2.5" stroke="#99bd9c" strokeWidth="1" fill="none" />
    <circle cx="95" cy="100" r="2.5" stroke="#99bd9c" strokeWidth="1" fill="none" />
    <circle cx="120" cy="70" r="2.5" stroke="#99bd9c" strokeWidth="1" fill="none" />
    <circle cx="145" cy="60" r="2.5" stroke="#99bd9c" strokeWidth="1" fill="none" />
  </svg>
);

// ─── 8. Error State ───
export const ErrorState = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Warning triangle */}
    <path d="M100 30 L165 140 L35 140 Z" stroke="#2a2a27" strokeWidth="1" />
    {/* Inner triangle */}
    <path d="M100 50 L150 130 L50 130 Z" stroke="#e3d9d4" strokeWidth="1" opacity="0.3" />
    {/* Exclamation */}
    <line x1="100" y1="70" x2="100" y2="105" stroke="#e3d9d4" strokeWidth="2" strokeLinecap="square" />
    <circle cx="100" cy="118" r="2" fill="#e3d9d4" />
    {/* Decorative */}
    <circle cx="30" cy="50" r="2" fill="#99bd9c" opacity="0.2" />
    <circle cx="170" cy="45" r="1.5" fill="#99bd9c" opacity="0.15" />
  </svg>
);

// ─── 9. Success State ───
export const SuccessState = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Circle */}
    <circle cx="100" cy="80" r="45" stroke="#99bd9c" strokeWidth="1.5" opacity="0.3" />
    <circle cx="100" cy="80" r="35" stroke="#99bd9c" strokeWidth="1" opacity="0.5" />
    {/* Checkmark */}
    <polyline points="78 80 92 94 122 64" stroke="#99bd9c" strokeWidth="2.5" fill="none" strokeLinecap="square" strokeLinejoin="miter" />
    {/* Sparkles */}
    <path d="M55 45 L55 40 M55 45 L50 45 M55 45 L55 50 M55 45 L60 45" stroke="#99bd9c" strokeWidth="1" />
    <path d="M145 55 L145 50 M145 55 L140 55 M145 55 L145 60 M145 55 L150 55" stroke="#99bd9c" strokeWidth="1" opacity="0.6" />
  </svg>
);

// ─── 10. No Users ───
export const NoUsers = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Main user */}
    <circle cx="100" cy="60" r="18" stroke="#e3d9d4" strokeWidth="1.5" />
    <path d="M70 120 C70 95, 130 95, 130 120" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    {/* Small user left */}
    <circle cx="55" cy="75" r="12" stroke="#4a463f" strokeWidth="1" opacity="0.5" />
    <path d="M38 115 C38 100, 72 100, 72 115" stroke="#4a463f" strokeWidth="1" fill="none" opacity="0.5" />
    {/* Small user right */}
    <circle cx="145" cy="75" r="12" stroke="#4a463f" strokeWidth="1" opacity="0.5" />
    <path d="M128 115 C128 100, 162 100, 162 115" stroke="#4a463f" strokeWidth="1" fill="none" opacity="0.5" />
    {/* Question marks */}
    <text x="52" y="78" fill="#99bd9c" fontSize="10" fontFamily="monospace">?</text>
    <text x="142" y="78" fill="#99bd9c" fontSize="10" fontFamily="monospace">?</text>
  </svg>
);

// ─── 11. Empty Folder ───
export const EmptyFolder = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Open folder */}
    <path d="M40 60 L70 60 L80 50 L140 50 L140 80" stroke="#2a2a27" strokeWidth="1" fill="none" />
    <path d="M40 60 L35 120 L155 120 L160 70 L100 70" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    <line x1="35" y1="120" x2="155" y2="120" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* Empty space indicator */}
    <circle cx="100" cy="95" r="15" stroke="#99bd9c" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
    <line x1="100" y1="87" x2="100" y2="103" stroke="#99bd9c" strokeWidth="1" opacity="0.4" />
    <line x1="92" y1="95" x2="108" y2="95" stroke="#99bd9c" strokeWidth="1" opacity="0.4" />
  </svg>
);

// ─── 12. Coming Soon ───
export const ComingSoon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Rocket body */}
    <path d="M100 25 L100 110" stroke="#2a2a27" strokeWidth="1" />
    <path d="M85 70 Q100 15 115 70 L115 100 Q100 110 85 100Z" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    {/* Window */}
    <circle cx="100" cy="60" r="10" stroke="#e3d9d4" strokeWidth="1" />
    {/* Fins */}
    <path d="M85 95 L70 115 L85 105" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    <path d="M115 95 L130 115 L115 105" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    {/* Flame */}
    <path d="M92 108 Q100 130 108 108" stroke="#99bd9c" strokeWidth="1.5" fill="none" />
    <path d="M96 108 Q100 120 104 108" stroke="#99bd9c" strokeWidth="1" fill="none" opacity="0.5" />
    {/* Stars */}
    <circle cx="50" cy="40" r="1.5" fill="#99bd9c" opacity="0.4" />
    <circle cx="155" cy="55" r="1" fill="#99bd9c" opacity="0.3" />
    <circle cx="45" cy="100" r="1" fill="#e3d9d4" opacity="0.2" />
    <circle cx="160" cy="110" r="1.5" fill="#e3d9d4" opacity="0.2" />
  </svg>
);

// ─── 13. Under Construction ───
export const UnderConstruction = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Barrier */}
    <rect x="30" y="100" width="140" height="20" rx="0" stroke="#e3d9d4" strokeWidth="1.5" />
    <line x1="30" y1="100" x2="170" y2="100" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* Stripes */}
    <line x1="50" y1="100" x2="40" y2="120" stroke="#99bd9c" strokeWidth="8" opacity="0.3" />
    <line x1="80" y1="100" x2="70" y2="120" stroke="#99bd9c" strokeWidth="8" opacity="0.3" />
    <line x1="110" y1="100" x2="100" y2="120" stroke="#99bd9c" strokeWidth="8" opacity="0.3" />
    <line x1="140" y1="100" x2="130" y2="120" stroke="#99bd9c" strokeWidth="8" opacity="0.3" />
    <line x1="170" y1="100" x2="160" y2="120" stroke="#99bd9c" strokeWidth="8" opacity="0.3" />
    {/* Legs */}
    <line x1="45" y1="120" x2="45" y2="135" stroke="#e3d9d4" strokeWidth="2" />
    <line x1="155" y1="120" x2="155" y2="135" stroke="#e3d9d4" strokeWidth="2" />
    {/* Gear */}
    <circle cx="100" cy="55" r="18" stroke="#e3d9d4" strokeWidth="1.5" />
    <circle cx="100" cy="55" r="8" stroke="#4a463f" strokeWidth="1" />
    {/* Gear teeth - simplified as cross */}
    <line x1="100" y1="30" x2="100" y2="38" stroke="#e3d9d4" strokeWidth="2" />
    <line x1="100" y1="72" x2="100" y2="80" stroke="#e3d9d4" strokeWidth="2" />
    <line x1="75" y1="55" x2="82" y2="55" stroke="#e3d9d4" strokeWidth="2" />
    <line x1="118" y1="55" x2="125" y2="55" stroke="#e3d9d4" strokeWidth="2" />
  </svg>
);

// ─── 14. Unauthorized ───
export const Unauthorized = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Lock */}
    <rect x="65" y="70" width="70" height="55" rx="0" stroke="#e3d9d4" strokeWidth="1.5" />
    <path d="M80 70 V50 A20 20 0 01120 50 V70" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    {/* Keyhole */}
    <circle cx="100" cy="92" r="5" stroke="#99bd9c" strokeWidth="1" />
    <line x1="100" y1="97" x2="100" y2="110" stroke="#99bd9c" strokeWidth="1.5" />
    {/* X mark */}
    <circle cx="135" cy="45" r="12" stroke="#4a463f" strokeWidth="1" />
    <line x1="129" y1="39" x2="141" y2="51" stroke="#4a463f" strokeWidth="1" />
    <line x1="141" y1="39" x2="129" y2="51" stroke="#4a463f" strokeWidth="1" />
  </svg>
);

// ─── 15. Maintenance ───
export const Maintenance = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...svgProps} width="200" height="160" {...p}>
    {/* Wrench */}
    <path d="M70 55 L85 70 L78 77 L63 62" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    <path d="M63 62 C55 70, 55 85, 70 90 C85 95, 95 80, 90 70" stroke="#e3d9d4" strokeWidth="1.5" fill="none" />
    <circle cx="92" cy="68" r="6" stroke="#e3d9d4" strokeWidth="1.5" />
    {/* Spark */}
    <path d="M130 45 L130 55 M125 50 L135 50" stroke="#99bd9c" strokeWidth="1.5" />
    <path d="M145 60 L145 70 M140 65 L150 65" stroke="#99bd9c" strokeWidth="1" opacity="0.5" />
    {/* Ground line */}
    <line x1="40" y1="130" x2="160" y2="130" stroke="#2a2a27" strokeWidth="1" />
  </svg>
);
