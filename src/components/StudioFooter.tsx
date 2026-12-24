'use client';

import { ArrowUp } from 'lucide-react';
import React from 'react';

const PANTONE_CHIPS = [
  { code: '14-4812', name: 'Aqua Splash', hex: '#84CFD1' },
  { code: '19-4055', name: 'Galaxy Blue', hex: '#2B4D7D' },
  { code: '15-3909', name: 'Cosmic Sky', hex: '#AAABC4' },
  { code: '17-3926', name: 'Troposphere', hex: '#74859D' },
  { code: '17-1708', name: 'Moonscape', hex: '#74606C' },
  { code: '18-3025', name: 'Striking Purple', hex: '#924E87' },
  { code: '16-2614', name: 'Moonlite Mauve', hex: '#D28FAF' },
  { code: '18-1856', name: 'Virtual Pink', hex: '#C6174D' },
];

export default function StudioFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="minimal-footer">
      <div className="container">
        <div className="footer-palette-strip">
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              marginBottom: '4px',
            }}
          >
            Pantone TCX palette
          </span>
          <div className="footer-pantone-chips">
            {PANTONE_CHIPS.map((c) => (
              <div key={c.code} className="pantone-card-mini" title={`${c.code} TCX ${c.name} (${c.hex})`}>
                <div className="pantone-card-swatch" style={{ backgroundColor: c.hex }} />
                <div className="pantone-card-meta">
                  <span className="pantone-card-code">{c.code}</span>
                  <span className="pantone-card-name">{c.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-container-grid">
          <div className="footer-studio-info">
            <span className="brand-name">Aangi Shah</span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <p>UI/UX · Visual Design · Brand Identity</p>
          </div>
          <div style={{ color: 'var(--text-muted)' }} className="tabular">
            © 2026 Aangi Shah
          </div>
          <button type="button" onClick={scrollToTop} className="back-to-top-btn">
            Back to top
            <ArrowUp size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
