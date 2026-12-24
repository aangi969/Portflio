import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Arunika Studio case study — Aangi Shah',
  description: 'Visual identity and brand design system for Arunika Studio, designed by Aangi Shah.',
};

export default function ArunikaPage() {
  return (
    <>
      <section className="case-hero">
        <div className="container">
          <span className="section-label reveal">02 / Brand identity</span>
          <h1 className="page-title reveal">Arunika Studio</h1>
          <p className="page-intro reveal">
            Building a cohesive visual identity, monogram architecture, and tactile brand system for a creative
            collective.
          </p>

          <div className="case-hero-meta reveal delay-1">
            <div className="case-meta-block">
              <h5>Role</h5>
              <p>Brand Designer and Developer</p>
            </div>
            <div className="case-meta-block">
              <h5>Year</h5>
              <p className="tabular">2024–2025</p>
            </div>
            <div className="case-meta-block">
              <h5>Focus</h5>
              <p>Brand Identity · Visual Design · Web Design</p>
            </div>
            <div className="case-meta-block">
              <h5>Tools</h5>
              <p>Figma · Illustrator · HTML/CSS</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container reveal" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-8)' }}>
        <div className="case-full-image">
          <svg width="100%" height="auto" viewBox="0 0 1200 640" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="1200" height="640" fill="#111827" />
            <circle cx="600" cy="300" r="255" stroke="#D28FAF" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="600" cy="300" r="180" stroke="#84CFD1" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="200" y1="300" x2="1000" y2="300" stroke="#AAABC4" strokeOpacity="0.2" strokeWidth="0.8" />
            <line x1="600" y1="40" x2="600" y2="560" stroke="#AAABC4" strokeOpacity="0.2" strokeWidth="0.8" />

            <g transform="translate(600, 270) scale(1.6)">
              <text x="-48" y="30" fill="#F5F7FA" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
                A
              </text>
              <text x="0" y="46" fill="#D28FAF" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
                S
              </text>
              <path d="M -80,18 C -50,45 -30,0 -10,0 C 20,0 55,42 85,15" stroke="#84CFD1" strokeWidth="3" fill="none" strokeLinecap="round" />
              <line x1="-120" y1="100" x2="-15" y2="100" stroke="#AAABC4" strokeWidth="1" />
              <line x1="15" y1="100" x2="120" y2="100" stroke="#AAABC4" strokeWidth="1" />
              <text x="0" y="80" fill="#F5F7FA" fontFamily="sans-serif" fontSize="14" fontWeight="500" letterSpacing="0.2em" textAnchor="middle">
                Arunika Studio
              </text>
              <text x="0" y="122" fill="#84CFD1" fontFamily="monospace" fontSize="8" fontWeight="400" textAnchor="middle">
                Design · Create · Inspire
              </text>
            </g>

            <path d="M 600 300 Q 560 380 460 390" fill="none" stroke="#84CFD1" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
            <circle cx="600" cy="300" r="3.5" fill="#84CFD1" />
            <text x="310" y="394" fill="#84CFD1" fontFamily="monospace" fontSize="11" fontWeight="400">
              Interlacing Bezier curve
            </text>
          </svg>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">01</div>
          <div className="case-main-content">
            <span className="section-label">Concept</span>
            <h3>Logo and wordmark</h3>
            <p>
              Arunika Studio is an independent creative collective. The visual identity system centers on transition,
              dawn (Arunika), and disciplined alignment. Constructed on concentric geometric circles, the monogram
              guarantees mathematical balance across print and digital touchpoints.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="240" rx="12" fill="#FFFFFF" />
                <path d="M40 120H560M300 20V220" stroke="#E5E7EB" strokeWidth="0.8" />
                <circle cx="300" cy="100" r="62" stroke="#D28FAF" strokeWidth="1.25" strokeDasharray="3 3" />
                <g transform="translate(300, 100) scale(0.65)">
                  <text x="-48" y="30" fill="#2B4D7D" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
                    A
                  </text>
                  <text x="0" y="46" fill="#924E87" fontFamily="Georgia, serif" fontSize="110" fontWeight="400">
                    S
                  </text>
                  <path d="M -80,18 C -50,45 -30,0 -10,0 C 20,0 55,42 85,15" stroke="#C6174D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </g>
                <text x="300" y="196" fill="#111827" fontFamily="sans-serif" fontSize="13" fontWeight="500" textAnchor="middle" letterSpacing="0.16em">
                  Arunika
                </text>
                <text x="300" y="214" fill="#6B7487" fontFamily="monospace" fontSize="10" fontWeight="400" textAnchor="middle">
                  Geometric monogram assembly
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">02</div>
          <div className="case-main-content">
            <span className="section-label">Typography</span>
            <h3>Typography pairing</h3>
            <p>
              We paired Instrument Serif for expressive display letterforms with Plus Jakarta Sans for structured layouts
              and JetBrains Mono for technical metadata.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 185" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="185" rx="12" fill="#FFFFFF" />
                <text x="40" y="58" fill="#2B4D7D" fontFamily="Georgia, serif" fontSize="34">
                  Instrument Serif Display
                </text>
                <text x="40" y="78" fill="#6B7487" fontFamily="monospace" fontSize="10" fontWeight="400">
                  Monogram and headline display
                </text>
                <line x1="40" y1="98" x2="560" y2="98" stroke="#E5E7EB" strokeWidth="1" />
                <text x="40" y="132" fill="#111827" fontFamily="sans-serif" fontSize="18" fontWeight="500">
                  Plus Jakarta Sans
                </text>
                <text x="40" y="152" fill="#6B7487" fontFamily="monospace" fontSize="10" fontWeight="400">
                  Body copy and interface hierarchy
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">03</div>
          <div className="case-main-content">
            <span className="section-label">Palette</span>
            <h3>Color system</h3>
            <p>
              Rooted in the studio&apos;s Pantone TCX palette, Arunika pairs Moonlite Mauve and Striking Purple for
              brand warmth with Galaxy Blue and Aqua Splash for clear digital legibility.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 165" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="165" rx="12" fill="#111827" />
                <g transform="translate(36, 28)">
                  <rect width="105" height="64" rx="6" fill="#924E87" />
                  <text x="4" y="84" fill="#F5F7FA" fontFamily="sans-serif" fontSize="10" fontWeight="500">
                    Striking Purple
                  </text>
                  <text x="4" y="98" fill="#9CA3B4" fontFamily="monospace" fontSize="9">
                    #924E87
                  </text>
                </g>
                <g transform="translate(174, 28)">
                  <rect width="105" height="64" rx="6" fill="#D28FAF" />
                  <text x="4" y="84" fill="#F5F7FA" fontFamily="sans-serif" fontSize="10" fontWeight="500">
                    Moonlite Mauve
                  </text>
                  <text x="4" y="98" fill="#9CA3B4" fontFamily="monospace" fontSize="9">
                    #D28FAF
                  </text>
                </g>
                <g transform="translate(312, 28)">
                  <rect width="105" height="64" rx="6" fill="#2B4D7D" stroke="#AAABC4" strokeOpacity="0.35" />
                  <text x="4" y="84" fill="#F5F7FA" fontFamily="sans-serif" fontSize="10" fontWeight="500">
                    Galaxy Blue
                  </text>
                  <text x="4" y="98" fill="#9CA3B4" fontFamily="monospace" fontSize="9">
                    #2B4D7D
                  </text>
                </g>
                <g transform="translate(450, 28)">
                  <rect width="105" height="64" rx="6" fill="#C6174D" />
                  <text x="4" y="84" fill="#F5F7FA" fontFamily="sans-serif" fontSize="10" fontWeight="500">
                    Virtual Pink
                  </text>
                  <text x="4" y="98" fill="#9CA3B4" fontFamily="monospace" fontSize="9">
                    #C6174D
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">04</div>
          <div className="case-main-content">
            <span className="section-label">Brand system</span>
            <h3>Applications and mockups</h3>
            <p>
              Brand collateral extends from stationery and studio envelopes to editorial social cards, anchored by
              consistent margin grids and crisp monogram placement.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 205" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="205" rx="12" fill="#ECEFF4" />
                <rect x="34" y="45" width="156" height="94" rx="8" fill="#FFFFFF" stroke="#AAABC4" strokeWidth="0.8" />
                <text x="50" y="76" fill="#2B4D7D" fontFamily="sans-serif" fontWeight="600" fontSize="12">
                  Arunika
                </text>
                <text x="50" y="88" fill="#C6174D" fontFamily="monospace" fontSize="7" fontWeight="400">
                  Design system
                </text>
                <line x1="50" y1="98" x2="174" y2="98" stroke="#E5E7EB" strokeWidth="0.8" />
                <text x="50" y="118" fill="#6B7487" fontFamily="monospace" fontSize="7">
                  aangishah969@gmail.com
                </text>

                <rect x="218" y="34" width="164" height="116" rx="8" fill="#FFFFFF" stroke="#AAABC4" strokeWidth="0.8" />
                <rect x="218" y="34" width="164" height="14" fill="#D28FAF" fillOpacity="0.35" rx="4" />
                <circle cx="300" cy="94" r="22" stroke="#924E87" strokeWidth="1" />
                <text x="300" y="99" fill="#2B4D7D" fontFamily="Georgia, serif" fontSize="16" textAnchor="middle">
                  AS
                </text>
                <text x="232" y="136" fill="#6B7487" fontFamily="monospace" fontSize="7" fontWeight="400">
                  Arunika Studio
                </text>

                <rect x="412" y="30" width="152" height="144" rx="8" fill="#2B4D7D" />
                <rect x="422" y="40" width="132" height="124" fill="none" stroke="#84CFD1" strokeOpacity="0.4" strokeWidth="0.8" rx="6" />
                <text x="488" y="92" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="18" textAnchor="middle">
                  Contemporary
                </text>
                <text x="488" y="112" fill="#FFFFFF" fontFamily="sans-serif" fontSize="14" fontWeight="500" textAnchor="middle">
                  Craft
                </text>
                <text x="488" y="134" fill="#84CFD1" fontFamily="monospace" fontSize="7" fontWeight="400" textAnchor="middle">
                  Collection 2026
                </text>
              </svg>
            </div>
          </div>
        </div>

        <Link href="/visual-design" className="case-next-card reveal" style={{ marginTop: 'var(--space-12)' }}>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--text-on-dark-muted)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Explore more
            </span>
            <h3 style={{ color: 'var(--text-on-dark)', fontSize: '24px' }}>Visual Design Archive</h3>
          </div>
          <ArrowUpRight size={20} strokeWidth={1.5} color="var(--pantone-aqua-splash)" />
        </Link>
      </section>
    </>
  );
}
