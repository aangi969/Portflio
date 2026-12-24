'use client';

import { ArrowUpRight, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface ArchivePiece {
  id: string;
  title: string;
  category: 'branding' | 'posters' | 'social' | 'digital' | 'ui';
  categoryLabel: string;
  meta: string;
  desc: string;
  spanClass: string;
  svg: React.ReactNode;
}

const PIECES: ArchivePiece[] = [
  {
    id: 'arunika-wordmark',
    title: 'Arunika Wordmark',
    category: 'branding',
    categoryLabel: 'Brand identity · 2026',
    meta: 'Brand identity · 2026',
    desc: 'Concentric geometric construction of the Arunika Studio AS monogram, balancing serif proportions with vector anchors.',
    spanClass: 'grid-item-span-4',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="300" fill="#FFFFFF" />
        <circle cx="150" cy="145" r="56" fill="none" stroke="#D28FAF" strokeWidth="1.2" strokeDasharray="3 4" />
        <g transform="translate(150, 145) scale(0.62)">
          <text x="-48" y="30" fill="#2B4D7D" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
            A
          </text>
          <text x="0" y="46" fill="#924E87" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
            S
          </text>
          <path d="M -80,18 C -50,45 -30,0 -10,0 C 20,0 55,42 85,15" stroke="#C6174D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
        <rect x="20" y="20" width="260" height="260" fill="none" stroke="#AAABC4" strokeOpacity="0.4" strokeWidth="1" rx="12" />
      </svg>
    ),
  },
  {
    id: 'swiss-form-poster',
    title: 'Swiss Form Type Poster',
    category: 'posters',
    categoryLabel: 'Posters · 2025',
    meta: 'Posters · 2025',
    desc: 'Swiss typographic poster pairing geometric sans hierarchy with serif contrast on a Galaxy Blue field.',
    spanClass: 'grid-item-span-8',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="300" fill="#2B4D7D" />
        <rect x="24" y="24" width="552" height="252" fill="none" stroke="#AAABC4" strokeOpacity="0.35" strokeWidth="1" rx="12" />
        <text x="56" y="106" fill="#F5F7FA" fontFamily="sans-serif" fontSize="48" fontWeight="500">
          Swiss Form
        </text>
        <text x="56" y="138" fill="#84CFD1" fontFamily="monospace" fontSize="12" fontWeight="400">
          Geometric and serif pairing study
        </text>
        <line x1="56" y1="164" x2="544" y2="164" stroke="#AAABC4" strokeOpacity="0.3" strokeWidth="1" />
        <text x="56" y="216" fill="#D28FAF" fontFamily="Georgia, serif" fontSize="30">
          Structured clarity with visual poise
        </text>
        <circle cx="520" cy="84" r="16" fill="#C6174D" />
      </svg>
    ),
  },
  {
    id: 'calendar-widget',
    title: 'Typographic Calendar Widget',
    category: 'ui',
    categoryLabel: 'UI · 2026',
    meta: 'UI component · 2026',
    desc: 'Compact schedule and design review widget for the ScholarFlex dashboard.',
    spanClass: 'grid-item-span-6',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="350" height="350" fill="#ECEFF4" />
        <rect x="28" y="28" width="294" height="294" fill="#FFFFFF" stroke="#AAABC4" strokeOpacity="0.45" rx="12" />
        <rect x="28" y="28" width="294" height="56" fill="#2B4D7D" rx="12" />
        <rect x="28" y="72" width="294" height="12" fill="#2B4D7D" />
        <text x="175" y="62" fill="#84CFD1" fontFamily="monospace" fontSize="12" fontWeight="500" textAnchor="middle">
          August 2026
        </text>
        <g transform="translate(52, 114)">
          <circle cx="22" cy="22" r="15" fill="#ECEFF4" />
          <text x="22" y="26" fill="#4B5565" fontFamily="sans-serif" fontSize="11" fontWeight="500" textAnchor="middle">
            12
          </text>
          <circle cx="74" cy="22" r="15" fill="#C6174D" />
          <text x="74" y="26" fill="#FFFFFF" fontFamily="sans-serif" fontSize="11" fontWeight="500" textAnchor="middle">
            13
          </text>
          <circle cx="126" cy="22" r="15" fill="#ECEFF4" />
          <text x="126" y="26" fill="#4B5565" fontFamily="sans-serif" fontSize="11" fontWeight="500" textAnchor="middle">
            14
          </text>
          <rect x="0" y="64" width="246" height="84" fill="#F5F7FA" stroke="#AAABC4" strokeOpacity="0.45" strokeWidth="1" rx="8" />
          <circle cx="24" cy="106" r="6" fill="#84CFD1" />
          <text x="42" y="100" fill="#111827" fontFamily="sans-serif" fontSize="12" fontWeight="500">
            Design Review
          </text>
          <text x="42" y="118" fill="#6B7487" fontFamily="sans-serif" fontSize="10" fontWeight="400">
            3:00 PM · ScholarFlex Dashboard
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'campaign-identity',
    title: 'Campaign Identity',
    category: 'social',
    categoryLabel: 'Social media · 2026',
    meta: 'Social media · 2026',
    desc: 'Modular campaign visual framework built with Galaxy Blue, Moonlite Mauve, and Aqua Splash markers.',
    spanClass: 'grid-item-span-6',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="350" height="350" fill="#2B4D7D" />
        <rect x="36" y="36" width="278" height="278" fill="#182233" stroke="#D28FAF" strokeOpacity="0.45" strokeWidth="1" rx="12" />
        <text x="175" y="150" fill="#F5F7FA" fontFamily="Georgia, serif" fontSize="36" textAnchor="middle">
          Tech Elecon
        </text>
        <text x="175" y="186" fill="#84CFD1" fontFamily="monospace" fontSize="11" fontWeight="400" textAnchor="middle">
          Campaign system
        </text>
        <rect x="125" y="212" width="100" height="2" fill="#C6174D" />
      </svg>
    ),
  },
  {
    id: 'bezier-vector',
    title: 'Bezier Path Vector Geometry',
    category: 'digital',
    categoryLabel: 'Digital design · 2026',
    meta: 'Digital design · 2026',
    desc: 'Vector coordinate study exploring cubic Bezier tension, tangent handles, and chromatic balance.',
    spanClass: 'grid-item-span-12',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 900 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="300" fill="#FFFFFF" />
        <rect x="24" y="24" width="852" height="252" fill="none" stroke="#AAABC4" strokeOpacity="0.45" strokeWidth="1" rx="12" strokeDasharray="4 4" />
        <path d="M120 150 C 280 35, 620 265, 780 150" stroke="#2B4D7D" strokeWidth="3" strokeLinecap="round" />
        <circle cx="450" cy="150" r="6" fill="#C6174D" />
        <line x1="450" y1="150" x2="390" y2="75" stroke="#84CFD1" strokeWidth="2" />
        <circle cx="390" cy="75" r="5" fill="#84CFD1" />
        <circle cx="120" cy="150" r="5" fill="#924E87" />
        <circle cx="780" cy="150" r="5" fill="#924E87" />
        <text x="450" y="216" fill="#111827" fontFamily="monospace" fontSize="12" fontWeight="500" textAnchor="middle">
          Vector coordinate paths
        </text>
        <text x="450" y="236" fill="#6B7487" fontFamily="sans-serif" fontSize="12" fontWeight="400" textAnchor="middle">
          Portfolio coordinate grid study
        </text>
      </svg>
    ),
  },
  {
    id: 'design-club-emblem',
    title: 'Design Club Emblem',
    category: 'branding',
    categoryLabel: 'Brand identity · 2025',
    meta: 'Brand identity · 2025',
    desc: 'Minimal triangular emblem built around concentric visual balance and purple geometry.',
    spanClass: 'grid-item-span-4',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="300" fill="#ECEFF4" />
        <polygon points="150,58 226,202 74,202" fill="none" stroke="#924E87" strokeWidth="2" />
        <polygon points="150,100 196,186 104,186" fill="none" stroke="#C6174D" strokeWidth="1.25" />
        <text x="150" y="242" fill="#2B4D7D" fontFamily="monospace" fontSize="11" fontWeight="500" textAnchor="middle">
          Design club mark
        </text>
        <rect x="20" y="20" width="260" height="260" fill="none" stroke="#AAABC4" strokeOpacity="0.45" strokeWidth="1" rx="12" />
      </svg>
    ),
  },
  {
    id: 'grid-system-poster',
    title: 'Grid System Poster Construction',
    category: 'posters',
    categoryLabel: 'Posters · 2026',
    meta: 'Posters · 2026',
    desc: 'Asymmetric 3-column Swiss grid poster exploring chromatic weight across Striking Purple, Galaxy Blue, and Aqua Splash.',
    spanClass: 'grid-item-span-8',
    svg: (
      <svg width="100%" height="100%" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="300" fill="#FFFFFF" />
        <rect x="24" y="24" width="132" height="252" fill="#924E87" rx="8" />
        <rect x="172" y="24" width="276" height="252" fill="#2B4D7D" rx="8" />
        <rect x="464" y="24" width="112" height="252" fill="#ECEFF4" stroke="#AAABC4" strokeOpacity="0.45" rx="8" />
        <text x="90" y="162" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="56" textAnchor="middle">
          B
        </text>
        <text x="310" y="158" fill="#FFFFFF" fontFamily="sans-serif" fontSize="26" fontWeight="500" textAnchor="middle">
          Grid Design
        </text>
        <circle cx="520" cy="150" r="24" fill="#84CFD1" />
        <circle cx="520" cy="216" r="10" fill="#C6174D" />
      </svg>
    ),
  },
];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'branding', label: 'Brand identity' },
  { key: 'posters', label: 'Posters' },
  { key: 'social', label: 'Social media' },
  { key: 'digital', label: 'Digital design' },
  { key: 'ui', label: 'UI' },
] as const;

export default function VisualArchiveGrid() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedPiece, setSelectedPiece] = useState<ArchivePiece | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPiece(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const visiblePieces =
    activeFilter === 'all' ? PIECES : PIECES.filter((p) => p.category === activeFilter);

  return (
    <>
      <div className="archive-filters reveal delay-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="archive-grid-irregular reveal delay-2">
        {visiblePieces.map((piece) => (
          <div
            key={piece.id}
            className={`archive-grid-item ${piece.spanClass}`}
            onClick={() => setSelectedPiece(piece)}
          >
            {piece.svg}
            <div className="archive-grid-overlay">
              <h4 className="archive-overlay-title">{piece.title}</h4>
              <span className="archive-overlay-category">
                {piece.categoryLabel}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`archive-lightbox ${selectedPiece ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedPiece(null);
        }}
      >
        {selectedPiece && (
          <div className="lightbox-dialog">
            <div className="lightbox-visual">{selectedPiece.svg}</div>
            <div className="lightbox-body">
              <div>
                <span className="section-label" style={{ marginBottom: '8px' }}>
                  {selectedPiece.meta}
                </span>
                <h3 style={{ marginBottom: '8px' }}>{selectedPiece.title}</h3>
                <p style={{ maxWidth: '600px' }}>{selectedPiece.desc}</p>
              </div>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close inspection modal"
                onClick={() => setSelectedPiece(null)}
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
