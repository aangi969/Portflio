import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'ScholarFlex case study — Aangi Shah',
  description:
    'Case study of ScholarFlex Student Learning and Internship Management platform, designed by Aangi Shah.',
};

export default function ScholarFlexPage() {
  return (
    <>
      <section className="case-hero">
        <div className="container">
          <span className="section-label reveal">01 / Product design</span>
          <h1 className="page-title reveal">ScholarFlex</h1>
          <p className="page-intro reveal">
            Designing a clearer digital workspace for students, coordinators, and internship verification.
          </p>

          <div className="case-hero-meta reveal delay-1">
            <div className="case-meta-block">
              <h5>Role</h5>
              <p>Lead UI/UX Designer</p>
            </div>
            <div className="case-meta-block">
              <h5>Year</h5>
              <p className="tabular">2024–2025</p>
            </div>
            <div className="case-meta-block">
              <h5>Focus</h5>
              <p>Product Design · UI/UX · Design System</p>
            </div>
            <div className="case-meta-block">
              <h5>Tools</h5>
              <p>Figma · React</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container reveal" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-8)' }}>
        <div className="case-full-image">
          <svg width="100%" height="auto" viewBox="0 0 1200 640" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="1200" height="640" fill="#2B4D7D" />
            <g transform="translate(100, 76)">
              <rect width="1000" height="488" fill="#F5F7FA" stroke="#111827" strokeOpacity="0.12" strokeWidth="1" rx="16" />
              <rect width="1000" height="62" fill="#FFFFFF" rx="16" />
              <line x1="0" y1="62" x2="1000" y2="62" stroke="#E5E7EB" strokeWidth="1" />
              <text x="32" y="38" fill="#111827" fontFamily="sans-serif" fontWeight="500" fontSize="14">
                ScholarFlex workspace
              </text>
              <rect x="836" y="16" width="136" height="30" rx="6" fill="#2B4D7D" />
              <text x="904" y="35" fill="#F5F7FA" fontFamily="monospace" fontSize="11" fontWeight="400" textAnchor="middle">
                Student portal
              </text>

              <rect y="62" width="224" height="426" fill="#FFFFFF" />
              <line x1="224" y1="62" x2="224" y2="488" stroke="#E5E7EB" strokeWidth="1" />
              <rect x="16" y="88" width="192" height="36" rx="8" fill="#2B4D7D" />
              <text x="32" y="110" fill="#FFFFFF" fontFamily="sans-serif" fontSize="12" fontWeight="500">
                Dashboard overview
              </text>
              <text x="32" y="156" fill="#4B5565" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Internship applications
              </text>
              <text x="32" y="196" fill="#4B5565" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Weekly progress logs
              </text>
              <text x="32" y="236" fill="#4B5565" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Evaluation records
              </text>

              <rect x="252" y="88" width="716" height="122" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
              <text x="280" y="138" fill="#111827" fontFamily="sans-serif" fontSize="22" fontWeight="500">
                Aarav Patel
              </text>
              <text x="280" y="168" fill="#4B5565" fontFamily="sans-serif" fontSize="13" fontWeight="400">
                Tech Elecon internship verification approved.
              </text>
              <circle cx="922" cy="149" r="16" fill="#84CFD1" />
              <path d="M915 149 L920 154 L930 144" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="252" y="234" width="346" height="222" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
              <text x="278" y="270" fill="#6B7487" fontFamily="monospace" fontSize="11" fontWeight="400">
                Internship timeline
              </text>
              <text x="278" y="308" fill="#111827" fontFamily="sans-serif" fontSize="18" fontWeight="500">
                Tech Elecon Pvt. Ltd.
              </text>
              <text x="278" y="330" fill="#4B5565" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                UI/UX Designer Intern
              </text>
              <text x="278" y="382" fill="#111827" fontFamily="sans-serif" fontSize="12" fontWeight="500">
                16 of 16 weeks completed
              </text>
              <rect x="278" y="398" width="294" height="6" rx="3" fill="#ECEFF4" />
              <rect x="278" y="398" width="294" height="6" rx="3" fill="#84CFD1" />

              <rect x="622" y="234" width="346" height="222" rx="12" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
              <text x="648" y="270" fill="#C6174D" fontFamily="monospace" fontSize="11" fontWeight="400">
                Pending tasks
              </text>

              <circle cx="662" cy="316" r="7" stroke="#2B4D7D" strokeWidth="1.5" />
              <text x="684" y="320" fill="#111827" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Download evaluation form
              </text>

              <circle cx="662" cy="358" r="7" stroke="#924E87" strokeWidth="1.5" />
              <text x="684" y="362" fill="#111827" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Submit signed weekly diary
              </text>

              <circle cx="662" cy="400" r="7" stroke="#AAABC4" strokeWidth="1.5" />
              <text x="684" y="404" fill="#6B7487" fontFamily="sans-serif" fontSize="12" fontWeight="400">
                Review grade marks
              </text>
            </g>
          </svg>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">01</div>
          <div className="case-main-content">
            <span className="section-label">Context</span>
            <h3>Overview</h3>
            <p>
              ScholarFlex is an integrated modular workspace engineered to manage student learning, academic placements,
              and official documents such as NOC letters. It brings students, college coordinators, and placement
              supervisors into one platform instead of scattered email chains and paper logs.
            </p>
            <div className="project-tag-list" style={{ marginTop: '12px' }}>
              {['Landing page', 'Dashboard', 'Playlists', 'NOC letter', 'Internship', 'Video analytics', 'My profile'].map((s) => (
                <span key={s} className="tag-pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">02</div>
          <div className="case-main-content">
            <span className="section-label">Problem</span>
            <h3>The challenge</h3>
            <p>
              Before ScholarFlex, students tracked weekly diaries, documents, and evaluation approvals across multiple
              separate platforms. This data fragmentation created administrative friction, manual audit errors, and
              delayed internship certifications between partner companies and the college system.
            </p>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">03</div>
          <div className="case-main-content">
            <span className="section-label">Blueprint</span>
            <h3>Information architecture</h3>
            <p>
              The workspace layout prioritizes a flat, predictable hierarchy. Primary administrative actions and student
              progress modules live in a persistent navigation rail to guarantee one-click traversal across sections.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="240" rx="12" fill="#FFFFFF" />
                <rect x="225" y="22" width="150" height="32" rx="8" fill="#2B4D7D" />
                <text x="300" y="42" fill="#FFFFFF" fontFamily="monospace" fontSize="10" fontWeight="400" textAnchor="middle">
                  Dashboard home
                </text>
                <path d="M300 54V82H110V104M300 54V104M300 82H490V104" stroke="#74859D" strokeWidth="1.2" />
                <rect x="40" y="104" width="140" height="32" rx="8" fill="#ECEFF4" stroke="#AAABC4" strokeWidth="1" />
                <text x="110" y="124" fill="#111827" fontFamily="sans-serif" fontSize="10" fontWeight="500" textAnchor="middle">
                  Profile engine
                </text>
                <rect x="230" y="104" width="140" height="32" rx="8" fill="#84CFD1" fillOpacity="0.28" stroke="#84CFD1" strokeWidth="1" />
                <text x="300" y="124" fill="#111827" fontFamily="sans-serif" fontSize="10" fontWeight="500" textAnchor="middle">
                  Internship status
                </text>
                <rect x="420" y="104" width="140" height="32" rx="8" fill="#ECEFF4" stroke="#AAABC4" strokeWidth="1" />
                <text x="490" y="124" fill="#111827" fontFamily="sans-serif" fontSize="10" fontWeight="500" textAnchor="middle">
                  Weekly journals
                </text>
                <path d="M300 136V162" stroke="#C6174D" strokeWidth="1.2" strokeDasharray="3 3" />
                <rect x="220" y="162" width="160" height="54" rx="8" fill="#FFFFFF" stroke="#D28FAF" strokeWidth="1" />
                <text x="242" y="184" fill="#4B5565" fontFamily="sans-serif" fontSize="10" fontWeight="400">
                  Progress logs
                </text>
                <text x="242" y="201" fill="#4B5565" fontFamily="sans-serif" fontSize="10" fontWeight="400">
                  Mentor ratings
                </text>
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
            <span className="section-label">Flow</span>
            <h3>User flow</h3>
            <p>
              The document verification path is optimized to operate in three student interactions. The system updates
              status transitions from Submitted to Coordinator Verification to Completed inside the coordinator panel as
              soon as a student signs off on weekly logs.
            </p>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">05</div>
          <div className="case-main-content">
            <span className="section-label">Structure</span>
            <h3>Wireframes</h3>
            <p>
              Low-fidelity structural frames validated widget positioning, content density, and responsive hierarchy
              prior to applying visual tokens.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="240" rx="12" fill="#FFFFFF" />
                <rect x="30" y="20" width="540" height="200" fill="none" stroke="#2B4D7D" strokeWidth="1" rx="8" />
                <line x1="30" y1="54" x2="570" y2="54" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="152" y1="54" x2="152" y2="220" stroke="#E5E7EB" strokeWidth="1" />
                <rect x="172" y="70" width="378" height="32" rx="6" fill="#ECEFF4" stroke="#84CFD1" strokeWidth="1" strokeDasharray="3 3" />
                <text x="188" y="90" fill="#2B4D7D" fontFamily="monospace" fontSize="10" fontWeight="400">
                  Header summary and verification status
                </text>
                <rect x="172" y="116" width="180" height="86" rx="8" fill="none" stroke="#AAABC4" strokeWidth="1" />
                <rect x="188" y="132" width="56" height="14" rx="4" fill="#84CFD1" fillOpacity="0.45" />
                <rect x="188" y="160" width="132" height="6" rx="3" fill="#ECEFF4" />
                <rect x="188" y="176" width="96" height="6" rx="3" fill="#ECEFF4" />
                <rect x="370" y="116" width="180" height="86" rx="8" fill="none" stroke="#AAABC4" strokeWidth="1" />
                <circle cx="394" cy="142" r="6" stroke="#C6174D" strokeWidth="1.5" />
                <rect x="410" y="139" width="110" height="6" rx="3" fill="#ECEFF4" />
                <circle cx="394" cy="172" r="6" stroke="#2B4D7D" strokeWidth="1.5" />
                <rect x="410" y="169" width="90" height="6" rx="3" fill="#ECEFF4" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">06</div>
          <div className="case-main-content">
            <span className="section-label">Style system</span>
            <h3>Design system</h3>
            <p>
              A unified UI kit governed by Pantone TCX color tokens, Plus Jakarta Sans UI typography, and Instrument
              Serif display headlines, mapped directly to CSS variables for Figma-to-React handoff.
            </p>
            <div className="case-full-image" style={{ padding: 'var(--space-6)', background: 'var(--bg-raised)' }}>
              <svg width="100%" height="auto" viewBox="0 0 600 185" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="185" rx="12" fill="#111827" />
                <text x="30" y="40" fill="#F5F7FA" fontFamily="monospace" fontSize="11" fontWeight="400">
                  System color tokens
                </text>
                <rect x="30" y="56" width="46" height="46" rx="6" fill="#2B4D7D" stroke="#AAABC4" strokeOpacity="0.3" />
                <text x="30" y="120" fill="#D1D5DB" fontFamily="sans-serif" fontSize="9" fontWeight="500">
                  Galaxy Blue
                </text>
                <text x="30" y="133" fill="#84CFD1" fontFamily="monospace" fontSize="9">
                  #2B4D7D
                </text>
                <rect x="104" y="56" width="46" height="46" rx="6" fill="#84CFD1" />
                <text x="104" y="120" fill="#D1D5DB" fontFamily="sans-serif" fontSize="9" fontWeight="500">
                  Aqua Splash
                </text>
                <text x="104" y="133" fill="#84CFD1" fontFamily="monospace" fontSize="9">
                  #84CFD1
                </text>
                <rect x="178" y="56" width="46" height="46" rx="6" fill="#C6174D" />
                <text x="178" y="120" fill="#D1D5DB" fontFamily="sans-serif" fontSize="9" fontWeight="500">
                  Virtual Pink
                </text>
                <text x="178" y="133" fill="#84CFD1" fontFamily="monospace" fontSize="9">
                  #C6174D
                </text>
                <text x="275" y="40" fill="#F5F7FA" fontFamily="monospace" fontSize="11" fontWeight="400">
                  Typography scales
                </text>
                <text x="275" y="76" fill="#FFFFFF" fontFamily="sans-serif" fontSize="20" fontWeight="500">
                  Plus Jakarta Sans
                </text>
                <text x="275" y="94" fill="#84CFD1" fontFamily="monospace" fontSize="10">
                  Interface headings and body (400–500)
                </text>
                <text x="275" y="126" fill="#D28FAF" fontFamily="Georgia, serif" fontSize="20">
                  Instrument Serif
                </text>
                <text x="275" y="143" fill="#9CA3B4" fontFamily="sans-serif" fontSize="10">
                  Hero display headline
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">07</div>
          <div className="case-main-content">
            <span className="section-label">Implementation</span>
            <h3>Final interface</h3>
            <p>
              The final user interface features modular card-based sections with clear typographic hierarchy. Combining
              neutral paper surfaces, hairline dividers, and Aqua Splash verification indicators delivers a fast,
              readable student experience.
            </p>
          </div>
        </div>
      </section>

      <section className="border-line" />

      <section className="container">
        <div className="case-layout-grid reveal">
          <div className="case-sidebar-num">08</div>
          <div className="case-main-content">
            <span className="section-label">Insight</span>
            <h3>Reflection</h3>
            <p>
              Designing ScholarFlex highlighted the balance between technical execution and visual character. Aligning
              React component structure with Figma design variables ensured developer handoffs remained seamless and final
              interfaces matched prototypes accurately.
            </p>
          </div>
        </div>

        <Link href="/work/vezgo" className="case-next-card reveal" style={{ marginTop: 'var(--space-12)' }}>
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
              Next case study
            </span>
            <h3 style={{ color: 'var(--text-on-dark)', fontSize: '24px' }}>VezGo app — Rider mobile app</h3>
          </div>
          <ArrowUpRight size={20} strokeWidth={1.5} color="var(--pantone-aqua-splash)" />
        </Link>
      </section>
    </>
  );
}
